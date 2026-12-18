// بيانات تجريبية (Mock Data) للوحة تحكم الصيدلية وإحصائيات العرض في منصة MedFind
// تنبيه: جميع السجلات والأرقام هنا افتراضية وتجريبية لأغراض العرض والتطوير فقط

export const DEFAULT_PHARMACY_ID = "ph-1";

export const INITIAL_ACTIVITY_LOG = [
  {
    id: "act-1",
    action: "تحديث حالة التوافر",
    details: "تم تحديث حالة دواء Panadol إلى (متوفر)",
    time: "منذ 10 دقائق",
    type: "update",
  },
  {
    id: "act-2",
    action: "إضافة دواء",
    details: "تمت إضافة دواء Glucophage إلى قائمة الصيدلية التجريبية",
    time: "منذ 15 دقيقة",
    type: "add",
  },
  {
    id: "act-3",
    action: "تحديث حالة التوافر",
    details: "تم تحديث حالة دواء Augmentin إلى (متوفر)",
    time: "منذ 30 دقيقة",
    type: "update",
  },
  {
    id: "act-4",
    action: "تنبيه مراجعة",
    details: "دواء Zyrtec يحتاج إلى تحديث حالة التوافر",
    time: "منذ 7 ساعات",
    type: "warning",
  },
  {
    id: "act-5",
    action: "تحديث بيانات",
    details: "تمت مراجعة أوقات العمل التجريبية للصيدلية",
    time: "منذ يوم",
    type: "info",
  },
];

export const DEMO_STATS = [
  {
    id: "stat-1",
    label: "صيدلية مسجلة تجريبياً",
    value: "12",
    note: "بيانات عرض تجريبية داخل أسيوط",
  },
  {
    id: "stat-2",
    label: "صنف دوائي في البيانات التجريبية",
    value: "12",
    note: "لأغراض اختبار البحث والتصفية",
  },
  {
    id: "stat-3",
    label: "منطقة مغطاة تجريبياً",
    value: "8",
    note: "أحياء ومناطق في محافظة أسيوط",
  },
];