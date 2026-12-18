import sql from "mssql";
import dotenv from "dotenv";

dotenv.config();

const trusted = String(process.env.DB_TRUSTED_CONNECTION).toLowerCase() === "true";
const config = trusted
  ? {
      server: process.env.DB_SERVER,
      database: process.env.DB_DATABASE || "MedFind",
      driver: "msnodesqlv8",
      options: { trustedConnection: true, encrypt: false },
    }
  : {
      server: process.env.DB_SERVER,
      database: process.env.DB_DATABASE || "MedFind",
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      options: { encrypt: false, trustServerCertificate: true },
    };

const poolPromise = sql.connect(config);

poolPromise
  .then(() => console.log(`SQL Server connected: ${config.database}`))
  .catch((error) => console.error(`SQL Server connection failed: ${error.message}`));

export { poolPromise, sql };
