import { createContext, useContext, useState } from "react";
import { INITIAL_PHARMACIES } from "../data/pharmacies";
import { INITIAL_MEDICINES } from "../data/medicines";
import {
  DEFAULT_PHARMACY_ID,
  INITIAL_ACTIVITY_LOG,
} from "../data/dashboard";

const MedFindContext = createContext(null);

export function MedFindProvider({ children }) {
  const [pharmacies, setPharmacies] = useState(INITIAL_PHARMACIES);
  const [medicines, setMedicines] = useState(INITIAL_MEDICINES);
  const [activityLog, setActivityLog] = useState(INITIAL_ACTIVITY_LOG);
  const [activePharmacyId, setActivePharmacyId] = useState(DEFAULT_PHARMACY_ID);

  // إضافة سطر جديد في سجل النشاط التجريبي
  const addActivity = (action, details, type = "info") => {
    const newEntry = {
      id: `act-${Date.now()}`,
      action,
      details,
      time: "الآن",
      type,
    };
    setActivityLog((prev) => [newEntry, ...prev]);
  };

  // تحديث حالة توافر دواء لصيدلية محددة
  const updateMedicineStatus = (medicineId, pharmacyId, newStatus) => {
    let medName = "";

    setMedicines((prev) =>
      prev.map((med) => {
        if (med.id !== medicineId) return med;
        medName = med.name;

        const exists = med.availability.some(
          (item) => item.pharmacyId === pharmacyId
        );

        const updatedAvailability = exists
          ? med.availability.map((item) =>
              item.pharmacyId === pharmacyId
                ? {
                    ...item,
                    status: newStatus,
                    lastUpdated: "الآن",
                    updatedMinutesAgo: 0,
                  }
                : item
            )
          : [
              ...med.availability,
              {
                pharmacyId,
                status: newStatus,
                lastUpdated: "الآن",
                updatedMinutesAgo: 0,
              },
            ];

        return { ...med, availability: updatedAvailability };
      })
    );

    const statusLabel =
      newStatus === "available"
        ? "متوفر"
        : newStatus === "unavailable"
          ? "غير متوفر"
          : "يحتاج إلى تحديث";

    if (medName) {
      addActivity(
        "تحديث حالة التوافر",
        `تم تحديث حالة دواء ${medName} إلى (${statusLabel})`,
        newStatus === "needs_update" ? "warning" : "update"
      );
    }
  };

  // إضافة دواء تجريبي جديد وربطه بالصيدلية الحالية
  const addMedicine = (newMedData, pharmacyId = activePharmacyId) => {
    const cleanName = newMedData.name.trim();
    const existingMed = medicines.find(
      (m) => m.name.toLowerCase() === cleanName.toLowerCase()
    );

    if (existingMed) {
      updateMedicineStatus(existingMed.id, pharmacyId, newMedData.status);
      return { success: true, message: `تم تحديث حالة ${existingMed.name} داخل الصيدلية.` };
    }

    const newMedicine = {
      id: `med-${Date.now()}`,
      name: cleanName,
      arabicName: newMedData.arabicName?.trim() || cleanName,
      activeIngredient: newMedData.activeIngredient?.trim() || "غير محدد",
      category: newMedData.category?.trim() || "أدوية متنوعة",
      form: newMedData.form?.trim() || "غير محدد في بيانات العرض",
      strength: newMedData.strength?.trim() || "",
      image: "",
      availability: [
        {
          pharmacyId,
          status: newMedData.status || "available",
          lastUpdated: "الآن",
          updatedMinutesAgo: 0,
        },
      ],
    };

    setMedicines((prev) => [newMedicine, ...prev]);

    setPharmacies((prev) =>
      prev.map((ph) =>
        ph.id === pharmacyId
          ? {
              ...ph,
              registeredMedicinesCount: ph.registeredMedicinesCount + 1,
              lastUpdated: "الآن",
            }
          : ph
      )
    );

    addActivity(
      "إضافة دواء",
      `تمت إضافة دواء ${cleanName} إلى قائمة الصيدلية التجريبية`,
      "add"
    );

    return { success: true, message: `تمت إضافة ${cleanName} بنجاح (بيانات تجريبية).` };
  };

  // حذف دواء تجريبي من قائمة صيدلية محددة
  const deleteMedicineFromPharmacy = (medicineId, pharmacyId = activePharmacyId) => {
    const targetMed = medicines.find((m) => m.id === medicineId);
    if (!targetMed) return;

    setMedicines((prev) =>
      prev.map((med) => {
        if (med.id !== medicineId) return med;
        return {
          ...med,
          availability: med.availability.filter(
            (item) => item.pharmacyId !== pharmacyId
          ),
        };
      })
    );

    setPharmacies((prev) =>
      prev.map((ph) =>
        ph.id === pharmacyId
          ? {
              ...ph,
              registeredMedicinesCount: Math.max(0, ph.registeredMedicinesCount - 1),
              lastUpdated: "الآن",
            }
          : ph
      )
    );

    addActivity(
      "حذف دواء تجريبي",
      `تم حذف دواء ${targetMed.name} من قائمة الصيدلية`,
      "delete"
    );
  };

  // تسجيل صيدلية تجريبية جديدة (محلياً فقط)
  const registerPharmacy = (formData) => {
    const newPharmacy = {
      id: `ph-${Date.now()}`,
      name: formData.name.trim(),
      managerName: formData.managerName.trim(),
      area: formData.area,
      address: `${formData.address.trim()} (بيانات تجريبية)`,
      phone: `${formData.phone.trim()} (تجريبي)`,
      hours: "مواعيد العمل لم تُحدد بعد (تجريبي)",
      distanceKm: 1.5,
      isActive: true,
      verified: false,
      registeredMedicinesCount: 0,
      lastUpdated: "الآن",
      image:
        "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?auto=format&fit=crop&w=800&q=80",
    };

    setPharmacies((prev) => [newPharmacy, ...prev]);
    setActivePharmacyId(newPharmacy.id);

    addActivity(
      "تسجيل صيدلية جديدة",
      `تم تسجيل ${newPharmacy.name} تجريبياً داخل منصة MedFind`,
      "add"
    );

    return newPharmacy;
  };

  return (
    <MedFindContext.Provider
      value={{
        pharmacies,
        medicines,
        activityLog,
        activePharmacyId,
        setActivePharmacyId,
        addMedicine,
        updateMedicineStatus,
        deleteMedicineFromPharmacy,
        registerPharmacy,
      }}
    >
      {children}
    </MedFindContext.Provider>
  );
}

export function useMedFind() {
  const context = useContext(MedFindContext);
  if (!context) {
    throw new Error("useMedFind must be used inside MedFindProvider");
  }
  return context;
}