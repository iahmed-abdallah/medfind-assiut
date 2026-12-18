import { useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  Search,
  MapPin,
  Clock,
  PhoneOff,
  ArrowLeft,
  SlidersHorizontal,
  AlertCircle,
  Pill,
  CheckCircle2,
  XCircle,
} from "lucide-react";
import { ASSIUT_AREAS } from "../data/pharmacies";
import { SEARCH_SUGGESTIONS } from "../data/medicines";
import { useMedFind } from "../context/MedFindContext";
import StatusBadge from "../components/StatusBadge";

export default function SearchResults() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get("q") || "";
  const initialArea = searchParams.get("area") || "الكل";

  const [queryInput, setQueryInput] = useState(initialQuery);
  const [selectedArea, setSelectedArea] = useState(initialArea);
  const [statusFilter, setStatusFilter] = useState("all");
  const [sortBy, setSortBy] = useState("closest");

  const { medicines, pharmacies } = useMedFind();

  const activeQuery = (searchParams.get("q") || "").trim();

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (queryInput.trim()) params.set("q", queryInput.trim());
    if (selectedArea && selectedArea !== "الكل") params.set("area", selectedArea);
    setSearchParams(params);
  };

  const handleSuggestionClick = (name) => {
    setQueryInput(name);
    const params = new URLSearchParams();
    params.set("q", name);
    if (selectedArea && selectedArea !== "الكل") params.set("area", selectedArea);
    setSearchParams(params);
  };

  // تجميع الأدوية المطابقة مع الصيدليات
  const matchedMedicines = useMemo(() => {
    if (!activeQuery) return [];
    const q = activeQuery.toLowerCase();
    return medicines.filter(
      (med) =>
        med.name.toLowerCase().includes(q) ||
        (med.arabicName && med.arabicName.toLowerCase().includes(q)) ||
        (med.activeIngredient && med.activeIngredient.toLowerCase().includes(q))
    );
  }, [activeQuery, medicines]);

  // دمج وتصفية وترتيب نتائج الصيدليات
  const resultEntries = useMemo(() => {
    const entries = [];
    matchedMedicines.forEach((med) => {
      med.availability.forEach((av) => {
        const pharmacy = pharmacies.find((p) => p.id === av.pharmacyId);
        if (!pharmacy) return;
        if (selectedArea !== "الكل" && pharmacy.area !== selectedArea) return;
        if (statusFilter !== "all" && av.status !== statusFilter) return;

        entries.push({
          key: `${med.id}-${pharmacy.id}`,
          medicine: med,
          pharmacy,
          status: av.status,
          lastUpdated: av.lastUpdated,
          updatedMinutesAgo: av.updatedMinutesAgo ?? 9999,
        });
      });
    });

    if (sortBy === "closest") {
      entries.sort((a, b) => a.pharmacy.distanceKm - b.pharmacy.distanceKm);
    } else if (sortBy === "latest") {
      entries.sort((a, b) => a.updatedMinutesAgo - b.updatedMinutesAgo);
    }

    return entries;
  }, [matchedMedicines, pharmacies, selectedArea, statusFilter, sortBy]);

  const availableCount = resultEntries.filter(
    (e) => e.status === "available"
  ).length;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* شريط البحث العلوي */}
      <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-xs space-y-4">
        <form
          onSubmit={handleSearchSubmit}
          className="flex flex-col md:flex-row gap-3"
        >
          <div className="flex-1 flex items-center gap-2.5 px-3.5 py-2.5 bg-slate-50 rounded-xl border border-slate-200 focus-within:border-[#0E7C7B]">
            <Search className="w-5 h-5 text-slate-400 shrink-0" />
            <input
              type="text"
              value={queryInput}
              onChange={(e) => setQueryInput(e.target.value)}
              placeholder="اكتب اسم الدواء (مثال: Panadol، Augmentin، Euthyrox)..."
              className="w-full bg-transparent text-sm text-[#0B3455] placeholder:text-slate-400 focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="bg-[#0E7C7B] hover:bg-[#0A5F5E] text-white text-sm font-semibold px-6 py-2.5 rounded-xl transition-colors cursor-pointer shrink-0"
          >
            بحث
          </button>
        </form>

        {/* أدوات التصفية والترتيب */}
        <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-slate-100">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2B4C65]">
            <SlidersHorizontal className="w-4 h-4 text-[#0E7C7B]" />
            تصفية:
          </span>

          <select
            value={selectedArea}
            onChange={(e) => setSelectedArea(e.target.value)}
            className="text-xs font-medium bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-[#0B3455] focus:outline-none focus:border-[#0E7C7B]"
          >
            {ASSIUT_AREAS.map((area) => (
              <option key={area} value={area}>
                المنطقة: {area}
              </option>
            ))}
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="text-xs font-medium bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-[#0B3455] focus:outline-none focus:border-[#0E7C7B]"
          >
            <option value="all">الحالة: الكل</option>
            <option value="available">متوفر فقط</option>
            <option value="unavailable">غير متوفر</option>
            <option value="needs_update">يحتاج إلى تحديث</option>
          </select>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="text-xs font-medium bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-[#0B3455] focus:outline-none focus:border-[#0E7C7B]"
          >
            <option value="closest">الترتيب: الأقرب (تجريبي)</option>
            <option value="latest">الترتيب: آخر تحديث</option>
          </select>
        </div>
      </div>

      {/* تنبيه البيانات التجريبية */}
      <div className="flex items-start gap-2.5 bg-amber-50 border border-amber-200 text-amber-800 rounded-xl p-3.5 text-xs">
        <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
        <span>
          جميع نتائج البحث والمسافات وحالات التوافر وأرقام الهواتف هي بيانات تجريبية (Mock Data) لأغراض العرض فقط، وليست مخزوناً حقيقياً.
        </span>
      </div>

      {/* الحالة 1: المستخدم لم يكتب اسم دواء */}
      {!activeQuery ? (
        <div className="bg-white rounded-2xl border border-slate-200/80 p-10 text-center space-y-5">
          <div className="w-14 h-14 rounded-2xl bg-[#0E7C7B]/10 text-[#0E7C7B] flex items-center justify-center mx-auto">
            <Search className="w-7 h-7" />
          </div>
          <div className="space-y-1.5">
            <h2 className="text-xl font-bold text-[#0B3455]">
              ابدأ بالبحث عن اسم الدواء
            </h2>
            <p className="text-sm text-[#2B4C65]">
              اكتب اسم الدواء في مربع البحث بالأعلى أو اختر أحد أسماء العرض التجريبية:
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
            {SEARCH_SUGGESTIONS.map((name) => (
              <button
                key={name}
                type="button"
                onClick={() => handleSuggestionClick(name)}
                className="px-4 py-2 rounded-xl bg-slate-50 hover:bg-[#0E7C7B] hover:text-white border border-slate-200 text-sm font-medium text-[#0B3455] transition-colors cursor-pointer"
              >
                {name}
              </button>
            ))}
          </div>
          <p className="text-xs text-slate-400">
            نصيحة للتجربة: ابحث عن <strong>Euthyrox</strong> (متوفر في صيدلية واحدة) أو <strong>Ventolin</strong> (غير متوفر حالياً).
          </p>
        </div>
      ) : matchedMedicines.length === 0 ? (
        /* الحالة 2: لا توجد نتائج مطابقة */
        <div className="bg-white rounded-2xl border border-slate-200/80 p-10 text-center space-y-5">
          <div className="w-14 h-14 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center mx-auto">
            <XCircle className="w-7 h-7" />
          </div>
          <div className="space-y-1.5">
            <h2 className="text-xl font-bold text-[#0B3455]">
              لا توجد نتائج مطابقة لـ "{activeQuery}"
            </h2>
            <p className="text-sm text-[#2B4C65]">
              تأكد من كتابة الاسم بشكل صحيح، أو جرّب البحث عن أحد الأسماء التجريبية التالية (ليست بدائل علاجية):
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-2">
            {SEARCH_SUGGESTIONS.map((name) => (
              <button
                key={name}
                type="button"
                onClick={() => handleSuggestionClick(name)}
                className="px-4 py-2 rounded-xl bg-slate-50 hover:bg-[#0E7C7B] hover:text-white border border-slate-200 text-sm font-medium text-[#0B3455] transition-colors cursor-pointer"
              >
                {name}
              </button>
            ))}
          </div>
        </div>
      ) : (
        /* عرض ملخص الدواء والنتائج */
        <div className="space-y-6">
          {/* رأس النتائج */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white rounded-2xl border border-slate-200/80 p-5">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <Pill className="w-5 h-5 text-[#0E7C7B]" />
                <h1 className="text-xl font-bold text-[#0B3455]">
                  نتائج البحث عن: {activeQuery}
                </h1>
              </div>
              <p className="text-xs text-[#2B4C65]">
                إجمالي السجلات التجريبية المطابقة: <strong>{resultEntries.length}</strong>{" "}
                — متوفر في: <strong>{availableCount}</strong> صيدلية.
              </p>
            </div>

            {/* شارة ملخص الحالة */}
            {availableCount > 1 ? (
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-50 text-emerald-700 text-xs font-semibold border border-emerald-200 w-fit">
                <CheckCircle2 className="w-4 h-4" />
                متوفر في عدة صيدليات
              </span>
            ) : availableCount === 1 ? (
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-50 text-amber-700 text-xs font-semibold border border-amber-200 w-fit">
                <AlertCircle className="w-4 h-4" />
                متوفر في صيدلية واحدة فقط
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-rose-50 text-rose-700 text-xs font-semibold border border-rose-200 w-fit">
                <XCircle className="w-4 h-4" />
                غير متوفر في النتائج التجريبية الحالية
              </span>
            )}
          </div>

          {/* بطاقات الصيدليات */}
          {resultEntries.length === 0 ? (
            <div className="bg-white rounded-2xl border border-slate-200/80 p-8 text-center text-sm text-[#2B4C65]">
              لا توجد نتائج مطابقة لخيارات التصفية الحالية. جرّب تغيير المنطقة أو الحالة إلى "الكل".
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {resultEntries.map(({ key, medicine, pharmacy, status, lastUpdated }) => (
                <div
                  key={key}
                  className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-xs hover:shadow-md hover:border-[#0E7C7B]/40 transition-all flex flex-col gap-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-base font-bold text-[#0B3455]">
                        {pharmacy.name}
                      </h3>
                      <p className="text-xs text-[#2B4C65] mt-0.5">
                        {medicine.name}{" "}
                        {medicine.arabicName && medicine.arabicName !== medicine.name
                          ? `(${medicine.arabicName})`
                          : ""}{" "}
                        — {medicine.category}
                      </p>
                    </div>
                    <StatusBadge status={status} />
                  </div>

                  <div className="grid grid-cols-2 gap-2.5 text-xs text-[#2B4C65]">
                    <div className="flex items-center gap-1.5">
                      <MapPin className="w-4 h-4 text-[#0E7C7B] shrink-0" />
                      <span className="truncate">{pharmacy.area}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Clock className="w-4 h-4 text-slate-400 shrink-0" />
                      <span>آخر تحديث: {lastUpdated}</span>
                    </div>
                    <div className="col-span-2 text-slate-500">
                      المسافة التقريبية: <strong>{pharmacy.distanceKm} كم</strong> (تجريبي)
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5 pt-3 border-t border-slate-100 mt-auto">
                    <Link
                      to={`/pharmacy/${pharmacy.id}`}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 bg-[#0B3455] hover:bg-[#0E7C7B] text-white text-xs font-semibold py-2.5 px-3 rounded-xl transition-colors"
                    >
                      <span>عرض تفاصيل الصيدلية</span>
                      <ArrowLeft className="w-3.5 h-3.5" />
                    </Link>

                    <button
                      type="button"
                      disabled
                      title="الاتصال معطل لأن بيانات التواصل تجريبية"
                      className="inline-flex items-center justify-center gap-1.5 bg-slate-100 text-slate-400 text-xs font-medium py-2.5 px-3 rounded-xl cursor-not-allowed border border-slate-200"
                    >
                      <PhoneOff className="w-3.5 h-3.5" />
                      <span>اتصال تجريبي</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}