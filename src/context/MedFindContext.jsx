import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { INITIAL_PHARMACY_ID, INITIAL_ACTIVITY_LOG } from "../data/dashboard";
import { INITIAL_PHARMACIES } from "../data/pharmacies";
import { INITIAL_MEDICINES } from "../data/medicines";
import { createPharmacy, fetchPharmacies, updateInventoryStatus } from "../services/api";

const MedFindContext = createContext(null);

const normalizePharmacy = (pharmacy) => ({
  ...pharmacy,
  id: pharmacy.id,
  area: pharmacy.area || pharmacy.district || "وسط المدينة",
  district: pharmacy.district || pharmacy.area,
  isActive: pharmacy.isActive !== false,
  verified: Boolean(pharmacy.verified),
  registeredMedicinesCount: pharmacy.registeredMedicinesCount ?? 0,
  lastUpdated: pharmacy.lastUpdated || "الآن",
  distanceKm: pharmacy.distanceKm ?? 1,
});

export function MedFindProvider({ children }) {
  const [pharmacies, setPharmacies] = useState(INITIAL_PHARMACIES);
  const [medicines, setMedicines] = useState(INITIAL_MEDICINES);
  const [activityLog, setActivityLog] = useState(INITIAL_ACTIVITY_LOG);
  const [activePharmacyId, setActivePharmacyId] = useState(INITIAL_PHARMACY_ID);
  const [loading, setLoading] = useState(true);
  const [backendAvailable, setBackendAvailable] = useState(false);
  const [toasts, setToasts] = useState([]);

  const addToast = useCallback((message, type = "success") => {
    const id = `${Date.now()}-${Math.random()}`;
    setToasts((current) => [...current, { id, message, type }]);
    window.setTimeout(() => setToasts((current) => current.filter((toast) => toast.id !== id)), 3500);
  }, []);

  const addActivity = useCallback((action, details, type = "info") => {
    setActivityLog((current) => [{
      id: `act-${Date.now()}`,
      action,
      details,
      time: "الآن",
      type,
    }, ...current]);
  }, []);

  useEffect(() => {
    let mounted = true;
    fetchPharmacies()
      .then((records) => {
        if (!mounted) return;
        if (Array.isArray(records) && records.length) {
          setPharmacies(records.map(normalizePharmacy));
          setBackendAvailable(true);
        }
      })
      .catch(() => {
        if (mounted) {
          setBackendAvailable(false);
          addToast("الخادم غير متصل حالياً؛ تعمل المنصة ببيانات محفوظة.", "warning");
        }
      })
      .finally(() => mounted && setLoading(false));
    return () => { mounted = false; };
  }, [addToast]);

  const registerPharmacy = async (formData) => {
    const payload = {
      name: formData.name.trim(),
      district: formData.area || formData.district,
      address: formData.address.trim(),
      phone: formData.phone.trim(),
      hours: formData.hours || "9:00 ص - 11:00 م",
      is_24_7: Boolean(formData.is24_7),
      has_delivery: Boolean(formData.hasDelivery),
    };
    try {
      const created = await createPharmacy(payload);
      const pharmacy = normalizePharmacy({
        ...created,
        area: created.district,
        managerName: formData.managerName,
        verified: true,
      });
      setPharmacies((current) => [pharmacy, ...current]);
      setActivePharmacyId(pharmacy.id);
      addActivity("تسجيل صيدلية جديدة", `تم تسجيل ${pharmacy.name} بنجاح`, "add");
      addToast("تم تسجيل الصيدلية وحفظها بنجاح.");
      return pharmacy;
    } catch (error) {
      addToast(error.message || "تعذر حفظ الصيدلية.", "error");
      throw error;
    }
  };

  const updateMedicineStatus = async (medicineId, pharmacyId, newStatus) => {
    setMedicines((current) => current.map((medicine) => medicine.id === medicineId
      ? { ...medicine, availability: medicine.availability.map((item) => item.pharmacyId === pharmacyId
        ? { ...item, status: newStatus, lastUpdated: "الآن", updatedMinutesAgo: 0 }
        : item) }
      : medicine));
    addActivity("تحديث حالة التوافر", `تم تحديث حالة الدواء إلى (${newStatus})`, "update");
    try {
      await updateInventoryStatus({ pharmacy_id: pharmacyId, medicine_id: medicineId, status: newStatus });
      addToast("تم تحديث حالة المخزون.");
    } catch (error) {
      addToast(error.message || "تم التحديث محلياً وتعذر الحفظ على الخادم.", "warning");
    }
  };

  const addMedicine = (newMedData, pharmacyId = activePharmacyId) => {
    const name = newMedData.name.trim();
    const existing = medicines.find((medicine) => medicine.name.toLowerCase() === name.toLowerCase());
    if (existing) {
      updateMedicineStatus(existing.id, pharmacyId, newMedData.status);
      return { success: true, message: `تم تحديث حالة ${existing.name}.` };
    }
    const medicine = {
      id: `med-${Date.now()}`,
      name,
      arabicName: newMedData.arabicName || name,
      activeIngredient: newMedData.activeIngredient || "غير محدد",
      category: newMedData.category || "أدوية متنوعة",
      form: newMedData.form || "غير محدد",
      availability: [{ pharmacyId, status: newMedData.status || "available", lastUpdated: "الآن", updatedMinutesAgo: 0 }],
    };
    setMedicines((current) => [medicine, ...current]);
    addActivity("إضافة دواء", `تمت إضافة دواء ${name} إلى الصيدلية`, "add");
    addToast("تمت إضافة الدواء.");
    return { success: true, message: "تمت إضافة الدواء بنجاح." };
  };

  const deleteMedicineFromPharmacy = (medicineId, pharmacyId = activePharmacyId) => {
    setMedicines((current) => current.map((medicine) => medicine.id === medicineId
      ? { ...medicine, availability: medicine.availability.filter((item) => item.pharmacyId !== pharmacyId) }
      : medicine));
    addActivity("حذف دواء", "تم حذف الدواء من الصيدلية", "delete");
    addToast("تم حذف الدواء.", "info");
  };

  return (
    <MedFindContext.Provider value={{
      pharmacies, medicines, activityLog, activePharmacyId, setActivePharmacyId,
      loading, backendAvailable, registerPharmacy, updateMedicineStatus,
      addMedicine, deleteMedicineFromPharmacy, addActivity, addToast,
    }}>
      {children}
      <div className="fixed top-20 left-4 z-[100] space-y-2" aria-live="polite">
        {toasts.map((toast) => (
          <div key={toast.id} className={`rounded-xl px-4 py-3 text-sm text-white shadow-xl ${toast.type === "error" ? "bg-rose-600" : toast.type === "warning" ? "bg-amber-600" : toast.type === "info" ? "bg-slate-700" : "bg-emerald-600"}`}>
            {toast.message}
          </div>
        ))}
      </div>
    </MedFindContext.Provider>
  );
}

export function useMedFind() {
  const context = useContext(MedFindContext);
  if (!context) throw new Error("useMedFind must be used inside MedFindProvider");
  return context;
}


