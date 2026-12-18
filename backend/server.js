import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import dotenv from "dotenv";
import { poolPromise, sql } from "./db.js";

dotenv.config();

const app = express();
app.use(helmet());
app.use(cors());
app.use(express.json({ limit: "1mb" }));
app.use(morgan("dev"));

app.get("/api/health", async (_req, res, next) => {
  try {
    const pool = await poolPromise;
    await pool.request().query("SELECT 1 AS ok");
    res.json({ status: "ok", database: "connected" });
  } catch (error) {
    next(error);
  }
});

app.get("/api/pharmacies", async (req, res, next) => {
  try {
    const pool = await poolPromise;
    const request = pool.request();
    const conditions = [];
    if (req.query.district) {
      conditions.push("district = @district");
      request.input("district", sql.NVarChar, req.query.district);
    }
    if (req.query.is_24_7 !== undefined) {
      conditions.push("is_24_7 = @is24");
      request.input("is24", sql.Bit, req.query.is_24_7 === "true" ? 1 : 0);
    }
    if (req.query.has_delivery !== undefined) {
      conditions.push("has_delivery = @delivery");
      request.input("delivery", sql.Bit, req.query.has_delivery === "true" ? 1 : 0);
    }
    if (req.query.q) {
      conditions.push("(name LIKE @q OR address LIKE @q OR district LIKE @q)");
      request.input("q", sql.NVarChar, `%${req.query.q}%`);
    }
    const where = conditions.length ? `WHERE ${conditions.join(" AND ")}` : "";
    const result = await request.query(`SELECT * FROM dbo.Pharmacies ${where} ORDER BY created_at DESC, id DESC`);
    res.json(result.recordset);
  } catch (error) {
    next(error);
  }
});

app.get("/api/pharmacies/:id", async (req, res, next) => {
  try {
    const pool = await poolPromise;
    const id = Number(req.params.id);
    if (!Number.isInteger(id)) return res.status(400).json({ error: "معرّف الصيدلية غير صالح" });
    const result = await pool.request()
      .input("id", sql.Int, id)
      .query(`SELECT * FROM dbo.Pharmacies WHERE id=@id;
              SELECT i.*, m.name AS medicine_name, m.active_ingredient, m.category, m.dosage_form
              FROM dbo.PharmacyInventory i JOIN dbo.Medicines m ON m.id=i.medicine_id
              WHERE i.pharmacy_id=@id`);
    if (!result.recordsets[0].length) return res.status(404).json({ error: "الصيدلية غير موجودة" });
    res.json({ ...result.recordsets[0][0], inventory: result.recordsets[1] });
  } catch (error) {
    next(error);
  }
});

app.post("/api/pharmacies", async (req, res, next) => {
  try {
    const { name, district, address, phone, hours, is_24_7, has_delivery } = req.body;
    for (const [key, value] of Object.entries({ name, district, address, phone })) {
      if (!String(value || "").trim()) return res.status(400).json({ error: `حقل ${key} مطلوب` });
    }
    const pool = await poolPromise;
    const result = await pool.request()
      .input("name", sql.NVarChar(150), name.trim())
      .input("district", sql.NVarChar(100), district.trim())
      .input("address", sql.NVarChar(255), address.trim())
      .input("phone", sql.NVarChar(30), phone.trim())
      .input("hours", sql.NVarChar(100), String(hours || "9:00 ص - 11:00 م").trim())
      .input("is24", sql.Bit, is_24_7 ? 1 : 0)
      .input("delivery", sql.Bit, has_delivery ? 1 : 0)
      .query(`INSERT dbo.Pharmacies(name,district,address,phone,hours,is_24_7,has_delivery)
              OUTPUT INSERTED.*
              VALUES(@name,@district,@address,@phone,@hours,@is24,@delivery)`);
    res.status(201).json(result.recordset[0]);
  } catch (error) {
    next(error);
  }
});

app.get("/api/medicines/search", async (req, res, next) => {
  try {
    const q = String(req.query.q || "").trim();
    if (!q) return res.json([]);
    const pool = await poolPromise;
    const medicines = await pool.request()
      .input("q", sql.NVarChar, `%${q}%`)
      .query(`SELECT * FROM dbo.Medicines
              WHERE name LIKE @q OR active_ingredient LIKE @q
              ORDER BY name`);
    const records = [];
    for (const medicine of medicines.recordset) {
      const availability = await pool.request()
        .input("medicineId", sql.Int, medicine.id)
        .query(`SELECT i.status,i.quantity,i.updated_at,p.id AS pharmacy_id,p.name,p.district,p.address,p.phone,p.is_24_7,p.has_delivery
                FROM dbo.PharmacyInventory i JOIN dbo.Pharmacies p ON p.id=i.pharmacy_id
                WHERE i.medicine_id=@medicineId`);
      const alternatives = await pool.request()
        .input("ingredient", sql.NVarChar(150), medicine.active_ingredient)
        .input("id", sql.Int, medicine.id)
        .query(`SELECT DISTINCT m.id,m.name,m.active_ingredient,p.id AS pharmacy_id,p.name AS pharmacy_name,p.district
                FROM dbo.Medicines m JOIN dbo.PharmacyInventory i ON i.medicine_id=m.id
                JOIN dbo.Pharmacies p ON p.id=i.pharmacy_id
                WHERE m.active_ingredient=@ingredient AND m.id<>@id AND i.status IN ('available','low')`);
      records.push({ ...medicine, pharmacies: availability.recordset, alternatives: alternatives.recordset });
    }
    res.json(records);
  } catch (error) {
    next(error);
  }
});

app.patch("/api/inventory", async (req, res, next) => {
  try {
    const { pharmacy_id, medicine_id, status, quantity } = req.body;
    if (!pharmacy_id || !medicine_id || !["available", "low", "unavailable"].includes(status)) {
      return res.status(400).json({ error: "بيانات المخزون غير صالحة" });
    }
    const pool = await poolPromise;
    const result = await pool.request()
      .input("pharmacyId", sql.Int, pharmacy_id)
      .input("medicineId", sql.Int, medicine_id)
      .input("status", sql.NVarChar(50), status)
      .input("quantity", sql.Int, quantity == null ? null : quantity)
      .query(`UPDATE dbo.PharmacyInventory SET status=@status,quantity=@quantity,updated_at=GETDATE()
              WHERE pharmacy_id=@pharmacyId AND medicine_id=@medicineId;
              IF @@ROWCOUNT=0
              INSERT dbo.PharmacyInventory(pharmacy_id,medicine_id,status,quantity,updated_at)
              VALUES(@pharmacyId,@medicineId,@status,@quantity,GETDATE());
              SELECT * FROM dbo.PharmacyInventory WHERE pharmacy_id=@pharmacyId AND medicine_id=@medicineId`);
    res.json(result.recordset[0]);
  } catch (error) {
    next(error);
  }
});

app.use((_req, res) => res.status(404).json({ error: "المسار غير موجود" }));
app.use((error, _req, res, _next) => {
  console.error(error);
  res.status(error.status || 500).json({ error: "تعذر إتمام الطلب حالياً" });
});

const port = Number(process.env.PORT) || 5000;
app.listen(port, () => console.log(`MedFind API listening on http://localhost:${port}`));
