import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Pill,
  PlusCircle,
  ClipboardList,
  Building2,
  Settings,
  LogOut,
  Search,
  Trash2,
  CheckCircle2,
  XCircle,
  Clock,
  AlertCircle,
  Activity,
} from "lucide-react";
import { useMedFind } from "../context/MedFindContext";
import StatusBadge from "../components/StatusBadge";

const NAV_ITEMS = [
  { id: "overview", label: "الرئيسية", Icon: LayoutDashboard },
  { id: "medicines", label: "إدارة الأدوية", Icon: Pill },
  { id: "add", label: "إضافة دواء", Icon: PlusCircle },
  { id: "inventory", label: "إدارة المخزون", Icon: ClipboardList },
  { id: "profile", label: "بيانات الصيدلية", Icon: Building2 },
  { id: "settings", label: "الإعدادات", Icon: Settings },
];

export default function Dashboard() {
  const navigate = useNavigate();
  const {
    pharmacies,
    medicines,
    activityLog,
    activePharmacyId,
    setActivePharmacyId,
    addMedicine,
    updateMedicineStatus,
    deleteMedicineFromPharmacy,
  } = useMedFind();

  const [activeTab, setActiveTab] = useState("overview");
  const [searchTerm, setSearchTerm] = useState("");
  const [toast, setToast] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const [newMedForm, setNewMedForm] = useState({
    name: "",
    arabicName: "",
    activeIngredient: "",
    category: "مسكنات وخافضات حرارة",
    form: "أقراص",
    strength: "",
    status: "available",
  });

  const activePharmacy =
    pharmacies.find((p) => p.id === activePharmacyId) || pharmacies[0];

  const showToast = (message, type = "success") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  // أدوية الصيدلية الحالية
  const pharmacyMedicines = useMemo(() => {
    if (!activePharmacy) return [];
    const list = [];
    medicines.forEach((med) => {
      const av = med.availability.find(
        (item) => item.pharmacyId === activePharmacy.id
      );
      if (av) {
        list.push({
          ...med,
          status: av.status,
          lastUpdated: av.lastUpdated,
        });
      }
    });
    return list;
  }, [medicines, activePharmacy]);

  const filteredMedicines = useMemo(() => {
    if (!searchTerm.trim()) return pharmacyMedicines;
    const q = searchTerm.toLowerCase();
    return pharmacyMedicines.filter(
      (item) =>
        item.name.toLowerCase().includes(q) ||
        (item.arabicName && item.arabicName.toLowerCase().includes(q)) ||
        (item.category && item.category.toLowerCase().includes(q))
    );
  }, [pharmacyMedicines, searchTerm]);

  const stats = useMemo(() => {
    const total = pharmacyMedicines.length;
    const available = pharmacyMedicines.filter(
      (m) => m.status === "available"
    ).length;
    const unavailable = pharmacyMedicines.filter(
      (m) => m.status === "unavailable"
    ).length;
    const needsUpdate = pharmacyMedicines.filter(
      (m) => m.status === "needs_update"
    ).length;
    return { total, available, unavailable, needsUpdate };
  }, [pharmacyMedicines]);

  const handleStatusChange = (medId, newStatus) => {
    updateMedicineStatus(medId, activePharmacy.id, newStatus);
    showToast("تم تحديث حالة التوافر بنجاح (بيانات تجريبية).");
  };

  const handleConfirmDelete = () => {
    if (!deleteTarget) return;
    deleteMedicineFromPharmacy(deleteTarget.id, activePharmacy.id);
    showToast(`تم حذف دواء ${deleteTarget.name} من القائمة التجريبية.`, "info");
    setDeleteTarget(null);
  };

  const handleAddMedicineSubmit = (e) => {
    e.preventDefault();
    if (!newMedForm.name.trim()) {
      showToast("يرجى إدخال اسم الدواء أولاً.", "error");
      return;
    }
    const res = addMedicine(newMedForm, activePharmacy.id);
    showToast(res.message);
    setNewMedForm({
      name: "",
      arabicName: "",
      activeIngredient: "",
      category: "مسكنات وخافضات حرارة",
      form: "أقراص",
      strength: "",
      status: "available",
    });
    setActiveTab("medicines");
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* رسالة تنبيه (Toast) */}
      {toast && (
        <div
          className={`fixed bottom-5 left-5 z-50 px-4 py-3 rounded-xl shadow-lg text-sm font-semibold text-white transition-all ${
            toast.type === "error"
              ? "bg-rose-600"
              : toast.type === "info"
                ? "bg-[#0B3455]"
                : "bg-[#0E7C7B]"
          }`}
        >
          {toast.message}
        </div>
      )}

      {/* نافذة تأكيد الحذف */}
      {deleteTarget && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-sm w-full p-6 space-y-4 shadow-xl border border-slate-200">
            <h3 className="text-lg font-bold text-[#0B3455]">
              تأكيد حذف دواء تجريبي
            </h3>
            <p className="text-sm text-[#2B4C65]">
              هل أنت متأكد من حذف <strong>{deleteTarget.name}</strong> من قائمة{" "}
              {activePharmacy?.name}؟
            </p>
            <div className="flex items-center gap-2.5 pt-2">
              <button
                type="button"
                onClick={handleConfirmDelete}
                className="flex-1 bg-rose-600 hover:bg-rose-700 text-white text-sm font-semibold py-2.5 rounded-xl cursor-pointer transition-colors"
              >
                نعم، احذف
              </button>
              <button
                type="button"
                onClick={() => setDeleteTarget(null)}
                className="flex-1 bg-slate-100 hover:bg-slate-200 text-[#0B3455] text-sm font-semibold py-2.5 rounded-xl cursor-pointer transition-colors"
              >
                إلغاء
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar */}
        <aside className="bg-white rounded-2xl border border-slate-200/80 p-4 shadow-xs h-fit space-y-4">
          <div className="pb-3 border-b border-slate-100">
            <p className="text-xs text-slate-500 mb-1">لوحة تحكم الصيدلية</p>
            <select
              value={activePharmacyId}
              onChange={(e) => setActivePharmacyId(e.target.value)}
              className="w-full text-sm font-bold text-[#0B3455] bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 focus:outline-none focus:border-[#0E7C7B] cursor-pointer"
            >
              {pharmacies.map((ph) => (
                <option key={ph.id} value={ph.id}>
                  {ph.name}
                </option>
              ))}
            </select>
          </div>

          <nav className="space-y-1">
            {NAV_ITEMS.map(({ id, label, Icon }) => (
              <button
                key={id}
                type="button"
                onClick={() => setActiveTab(id)}
                className={`w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors cursor-pointer ${
                  activeTab === id
                    ? "bg-[#0E7C7B] text-white"
                    : "text-[#0B3455]/80 hover:bg-slate-100"
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{label}</span>
              </button>
            ))}
          </nav>

          <div className="pt-3 border-t border-slate-100">
            <button
              type="button"
              onClick={() => navigate("/")}
              className="w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-sm font-medium text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
            >
              <LogOut className="w-4 h-4 shrink-0" />
              <span>تسجيل الخروج (عودة للرئيسية)</span>
            </button>
          </div>
        </aside>

        {/* المحتوى الرئيسي */}
        <div className="lg:col-span-3 space-y-6">
          {/* تنبيه البيانات التجريبية */}
          <div className="flex items-start gap-2.5 bg-amber-50 border border-amber-200 text-amber-800 rounded-xl p-3.5 text-xs">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>
              لوحة تحكم تجريبية: جميع التعديلات والإضافات وحالات التوافر تتم محلياً في المتصفح (State / Mock Data) دون قاعدة بيانات.
            </span>
          </div>

          {/* 1. Overview */}
          {activeTab === "overview" && (
            <div className="space-y-6">
              <div>
                <h1 className="text-2xl font-bold text-[#0B3455]">
                  مرحباً، {activePharmacy?.name}
                </h1>
                <p className="text-sm text-[#2B4C65] mt-1">
                  ملخص سريع لحالة الأدوية التجريبية وآخر النشاطات.
                </p>
              </div>

              {/* كروت الإحصائيات */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-xs">
                  <Pill className="w-5 h-5 text-[#0B3455] mb-2" />
                  <div className="text-2xl font-bold text-[#0B3455]">
                    {stats.total}
                  </div>
                  <div className="text-xs text-slate-500 mt-0.5">
                    إجمالي الأدوية
                  </div>
                </div>
                <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-xs">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 mb-2" />
                  <div className="text-2xl font-bold text-emerald-600">
                    {stats.available}
                  </div>
                  <div className="text-xs text-slate-500 mt-0.5">متوفرة</div>
                </div>
                <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-xs">
                  <XCircle className="w-5 h-5 text-rose-600 mb-2" />
                  <div className="text-2xl font-bold text-rose-600">
                    {stats.unavailable}
                  </div>
                  <div className="text-xs text-slate-500 mt-0.5">
                    غير متوفرة
                  </div>
                </div>
                <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-xs">
                  <Clock className="w-5 h-5 text-amber-600 mb-2" />
                  <div className="text-2xl font-bold text-amber-600">
                    {stats.needsUpdate}
                  </div>
                  <div className="text-xs text-slate-500 mt-0.5">
                    تحتاج تحديث
                  </div>
                </div>
              </div>

              {/* Activity Log */}
              <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs">
                <div className="flex items-center gap-2 mb-4">
                  <Activity className="w-5 h-5 text-[#0E7C7B]" />
                  <h2 className="text-lg font-bold text-[#0B3455]">
                    آخر التحديثات (Activity Log)
                  </h2>
                </div>
                <div className="divide-y divide-slate-100">
                  {activityLog.slice(0, 6).map((entry) => (
                    <div
                      key={entry.id}
                      className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-sm"
                    >
                      <div>
                        <span className="font-semibold text-[#0B3455]">
                          {entry.action}:
                        </span>{" "}
                        <span className="text-[#2B4C65]">{entry.details}</span>
                      </div>
                      <span className="text-xs text-slate-400 shrink-0">
                        {entry.time}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* 2. إدارة الأدوية / إدارة المخزون */}
          {(activeTab === "medicines" || activeTab === "inventory") && (
            <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
              <div className="p-5 sm:p-6 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="text-lg font-bold text-[#0B3455]">
                    {activeTab === "inventory"
                      ? "إدارة المخزون وحالات التوافر"
                      : "إدارة أدوية الصيدلية"}
                  </h2>
                  <p className="text-xs text-[#2B4C65] mt-0.5">
                    عدّل حالة التوافر مباشرة أو احذف أي دواء تجريبي.
                  </p>
                </div>

                <div className="w-full sm:w-64 flex items-center gap-2 px-3 py-2 bg-slate-50 rounded-xl border border-slate-200 focus-within:border-[#0E7C7B]">
                  <Search className="w-4 h-4 text-slate-400 shrink-0" />
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="بحث داخل الجدول..."
                    className="w-full bg-transparent text-sm text-[#0B3455] focus:outline-none"
                  />
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-right text-sm">
                  <thead className="bg-slate-50 text-xs text-[#2B4C65] font-semibold border-b border-slate-200">
                    <tr>
                      <th className="px-5 py-3.5">اسم الدواء</th>
                      <th className="px-5 py-3.5">الشكل / التركيز</th>
                      <th className="px-5 py-3.5">الحالة الحالية</th>
                      <th className="px-5 py-3.5">تعديل التوافر</th>
                      <th className="px-5 py-3.5">آخر تحديث</th>
                      <th className="px-5 py-3.5">حذف</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredMedicines.length === 0 ? (
                      <tr>
                        <td
                          colSpan={6}
                          className="px-5 py-8 text-center text-sm text-slate-500"
                        >
                          لا توجد أدوية مطابقة للبحث.
                        </td>
                      </tr>
                    ) : (
                      filteredMedicines.map((item) => (
                        <tr
                          key={item.id}
                          className="hover:bg-slate-50/70 transition-colors"
                        >
                          <td className="px-5 py-3.5">
                            <div className="font-bold text-[#0B3455]">
                              {item.name}
                            </div>
                            <div className="text-xs text-slate-500">
                              {item.arabicName}
                            </div>
                          </td>
                          <td className="px-5 py-3.5 text-xs text-slate-500">
                            {item.form || "غير محدد"}{" "}
                            {item.strength ? `- ${item.strength}` : ""}
                          </td>
                          <td className="px-5 py-3.5">
                            <StatusBadge status={item.status} />
                          </td>
                          <td className="px-5 py-3.5">
                            <select
                              value={item.status}
                              onChange={(e) =>
                                handleStatusChange(item.id, e.target.value)
                              }
                              className="text-xs bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 text-[#0B3455] focus:outline-none focus:border-[#0E7C7B] cursor-pointer"
                            >
                              <option value="available">متوفر</option>
                              <option value="unavailable">غير متوفر</option>
                              <option value="needs_update">
                                يحتاج إلى تحديث
                              </option>
                            </select>
                          </td>
                          <td className="px-5 py-3.5 text-xs text-slate-500">
                            {item.lastUpdated}
                          </td>
                          <td className="px-5 py-3.5">
                            <button
                              type="button"
                              onClick={() => setDeleteTarget(item)}
                              className="p-2 rounded-lg text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
                              title="حذف دواء تجريبي"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* 3. إضافة دواء */}
          {activeTab === "add" && (
            <form
              onSubmit={handleAddMedicineSubmit}
              className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs space-y-5"
            >
              <div>
                <h2 className="text-lg font-bold text-[#0B3455]">
                  إضافة دواء تجريبي جديد
                </h2>
                <p className="text-xs text-[#2B4C65] mt-0.5">
                  سيُضاف الدواء إلى قائمة {activePharmacy?.name} ويظهر مباشرة في صفحة البحث.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#0B3455] mb-1">
                    الاسم التجاري (بالإنجليزية) *
                  </label>
                  <input
                    type="text"
                    value={newMedForm.name}
                    onChange={(e) =>
                      setNewMedForm((p) => ({ ...p, name: e.target.value }))
                    }
                    placeholder="مثال: Aspirin"
                    className="w-full px-3.5 py-2.5 bg-slate-50 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#0E7C7B]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#0B3455] mb-1">
                    الاسم بالعربية (اختياري)
                  </label>
                  <input
                    type="text"
                    value={newMedForm.arabicName}
                    onChange={(e) =>
                      setNewMedForm((p) => ({
                        ...p,
                        arabicName: e.target.value,
                      }))
                    }
                    placeholder="مثال: أسبرين"
                    className="w-full px-3.5 py-2.5 bg-slate-50 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#0E7C7B]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#0B3455] mb-1">
                    الفئة الدوائية
                  </label>
                  <input
                    type="text"
                    value={newMedForm.category}
                    onChange={(e) =>
                      setNewMedForm((p) => ({ ...p, category: e.target.value }))
                    }
                    className="w-full px-3.5 py-2.5 bg-slate-50 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#0E7C7B]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#0B3455] mb-1">
                    الشكل الدوائي
                  </label>
                  <input
                    type="text"
                    value={newMedForm.form}
                    onChange={(e) =>
                      setNewMedForm((p) => ({ ...p, form: e.target.value }))
                    }
                    placeholder="أقراص / كبسولات / ..."
                    className="w-full px-3.5 py-2.5 bg-slate-50 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#0E7C7B]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#0B3455] mb-1">
                    حالة التوافر التجريبية
                  </label>
                  <select
                    value={newMedForm.status}
                    onChange={(e) =>
                      setNewMedForm((p) => ({ ...p, status: e.target.value }))
                    }
                    className="w-full px-3.5 py-2.5 bg-slate-50 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#0E7C7B]"
                  >
                    <option value="available">متوفر</option>
                    <option value="unavailable">غير متوفر</option>
                    <option value="needs_update">يحتاج إلى تحديث</option>
                  </select>
                </div>
              </div>

              <button
                type="submit"
                className="bg-[#0E7C7B] hover:bg-[#0A5F5E] text-white text-sm font-semibold px-6 py-2.5 rounded-xl transition-colors cursor-pointer"
              >
                حفظ الدواء التجريبي
              </button>
            </form>
          )}

          {/* 4. بيانات الصيدلية */}
          {activeTab === "profile" && activePharmacy && (
            <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs space-y-4">
              <h2 className="text-lg font-bold text-[#0B3455]">
                بيانات الصيدلية (عرض تجريبي)
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-[#2B4C65]">
                <div className="p-4 rounded-xl bg-slate-50">
                  <div className="text-xs text-slate-400 mb-1">الاسم</div>
                  <div className="font-bold text-[#0B3455]">
                    {activePharmacy.name}
                  </div>
                </div>
                <div className="p-4 rounded-xl bg-slate-50">
                  <div className="text-xs text-slate-400 mb-1">المسؤول</div>
                  <div className="font-bold text-[#0B3455]">
                    {activePharmacy.managerName}
                  </div>
                </div>
                <div className="p-4 rounded-xl bg-slate-50">
                  <div className="text-xs text-slate-400 mb-1">المنطقة</div>
                  <div className="font-bold text-[#0B3455]">
                    {activePharmacy.area}
                  </div>
                </div>
                <div className="p-4 rounded-xl bg-slate-50">
                  <div className="text-xs text-slate-400 mb-1">الهاتف</div>
                  <div className="font-bold text-[#0B3455]" dir="ltr">
                    {activePharmacy.phone}
                  </div>
                </div>
                <div className="sm:col-span-2 p-4 rounded-xl bg-slate-50">
                  <div className="text-xs text-slate-400 mb-1">العنوان</div>
                  <div className="font-bold text-[#0B3455]">
                    {activePharmacy.address}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 5. الإعدادات */}
          {activeTab === "settings" && (
            <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs space-y-3">
              <h2 className="text-lg font-bold text-[#0B3455]">الإعدادات</h2>
              <p className="text-sm text-[#2B4C65]">
                إعدادات الحساب والتنبيهات وربط الـ API سيتم تفعيلها في مرحلة الـ Back-End.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}