import { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  MapPin,
  Phone,
  Clock,
  CheckCircle2,
  ArrowRight,
  Search,
  Pill,
  AlertCircle,
  User,
  Copy,
  Navigation,
  RefreshCw,
} from "lucide-react";
import { useMedFind } from "../context/MedFindContext";
import StatusBadge from "../components/StatusBadge";

export default function PharmacyDetails() {
  const { id } = useParams();
  const { pharmacies, medicines } = useMedFind();
  const [searchTerm, setSearchTerm] = useState("");

  const pharmacy = pharmacies.find((p) => p.id === id);

  // استخراج الأدوية المسجلة داخل هذه الصيدلية فقط
  const pharmacyMedicines = useMemo(() => {
    if (!pharmacy) return [];
    const list = [];

    medicines.forEach((med) => {
      const record = med.availability.find(
        (av) => av.pharmacyId === pharmacy.id
      );
      if (record) {
        list.push({
          ...med,
          status: record.status,
          lastUpdated: record.lastUpdated,
        });
      }
    });

    if (!searchTerm.trim()) return list;
    const q = searchTerm.toLowerCase();
    return list.filter(
      (item) =>
        item.name.toLowerCase().includes(q) ||
        (item.arabicName && item.arabicName.toLowerCase().includes(q)) ||
        (item.category && item.category.toLowerCase().includes(q))
    );
  }, [pharmacy, medicines, searchTerm]);

  if (!pharmacy) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center space-y-5">
        <div className="w-16 h-16 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center mx-auto">
          <AlertCircle className="w-8 h-8" />
        </div>
        <h1 className="text-2xl font-bold text-[#0B3455]">
          الصيدلية غير موجودة
        </h1>
        <p className="text-sm text-[#2B4C65]">
          لم نتمكن من العثور على هذه الصيدلية حالياً.
        </p>
        <Link
          to="/search"
          className="inline-flex items-center gap-2 bg-[#0E7C7B] hover:bg-[#0A5F5E] text-white text-sm font-semibold px-5 py-2.5 rounded-xl transition-colors"
        >
          <ArrowRight className="w-4 h-4" />
          العودة إلى صفحة البحث
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* زر الرجوع */}
      <Link
        to="/search"
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2B4C65] hover:text-[#0E7C7B] transition-colors"
      >
        <ArrowRight className="w-4 h-4" />
        العودة إلى نتائج البحث
      </Link>

      {/* بطاقة بيانات الصيدلية */}
      <div className="bg-white rounded-3xl border border-slate-200/80 overflow-hidden shadow-xs">
        <div className="grid grid-cols-1 md:grid-cols-3">
          {/* صورة الصيدلية */}
          <div className="relative h-56 md:h-auto bg-slate-100">
            <img
              src={pharmacy.image}
              alt={pharmacy.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute top-4 right-4">
              {pharmacy.isActive ? (
                <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold bg-emerald-500 text-white shadow-sm">
                  <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
                  مفتوح الآن • تحديث لحظي
                </span>
              ) : (
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-slate-700 text-white shadow-xs">
                  مغلق مؤقتاً
                </span>
              )}
            </div>
          </div>

          {/* المعلومات الأساسية */}
          <div className="md:col-span-2 p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <h1 className="text-2xl sm:text-3xl font-bold text-[#0B3455]">
                    {pharmacy.name}
                  </h1>
                  {pharmacy.verified && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full bg-[#0E7C7B]/10 text-[#0E7C7B]">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      موثقة
                    </span>
                  )}
                </div>
                <span className="text-xs font-medium px-3 py-1.5 rounded-lg bg-slate-100 text-[#0B3455]">
                  المسافة التقريبية: {pharmacy.distanceKm} كم
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-[#2B4C65]">
                <div className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-[#0E7C7B] shrink-0 mt-1" />
                  <span>
                    <strong>{pharmacy.area}:</strong> {pharmacy.address}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-[#0E7C7B] shrink-0" />
                  <span dir="ltr">{pharmacy.phone}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#0E7C7B] shrink-0" />
                  <span>{pharmacy.hours}</span>
                </div>
                <div className="flex items-center gap-2">
                  <User className="w-4 h-4 text-[#0E7C7B] shrink-0" />
                  <span>المسؤول: {pharmacy.managerName}</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 pt-5">
              <a href={`tel:${pharmacy.phone}`} className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0E7C7B] px-4 py-2.5 text-sm font-bold text-white">
                <Phone className="w-4 h-4" /> اتصال مباشر
              </a>
              <button type="button" onClick={() => navigator.clipboard?.writeText(pharmacy.phone)} className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-bold text-[#0B3455]">
                <Copy className="w-4 h-4" /> نسخ الرقم
              </button>
              <button type="button" className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-bold text-[#0B3455]">
                <RefreshCw className="w-4 h-4" /> طلب تحويل دواء
              </button>
              <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(pharmacy.address || pharmacy.name)}`} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-bold text-[#0B3455]">
                <Navigation className="w-4 h-4" /> الاتجاهات
              </a>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-100 text-xs text-slate-500">
              <div className="flex items-center gap-2">
                <Pill className="w-4 h-4 text-[#0E7C7B]" />
                <span>
                  إجمالي الأدوية المسجلة:{" "}
                  <strong className="text-[#0B3455]">
                    {pharmacy.registeredMedicinesCount}
                  </strong>{" "}
                </span>
              </div>
              <span>آخر تحديث للبيانات: {pharmacy.lastUpdated}</span>
            </div>
          </div>
        </div>
      </div>

      {/* قائمة أدوية الصيدلية + مربع البحث الداخلي */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
        <div className="p-5 sm:p-6 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-bold text-[#0B3455]">
              الأدوية المسجلة لدى الصيدلية
            </h2>
            <p className="text-xs text-[#2B4C65] mt-0.5">
              ابحث داخل أدوية {pharmacy.name} لمعرفة حالة توافرها.
            </p>
          </div>

          <div className="w-full sm:w-72 flex items-center gap-2 px-3 py-2 bg-slate-50 rounded-xl border border-slate-200 focus-within:border-[#0E7C7B]">
            <Search className="w-4 h-4 text-slate-400 shrink-0" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="ابحث داخل أدوية الصيدلية..."
              className="w-full bg-transparent text-sm text-[#0B3455] placeholder:text-slate-400 focus:outline-none"
            />
          </div>
        </div>

        {pharmacyMedicines.length === 0 ? (
          <div className="p-10 text-center text-sm text-[#2B4C65]">
            لا توجد أدوية مطابقة للبحث داخل هذه الصيدلية حالياً.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-right text-sm">
              <thead className="bg-slate-50 text-xs text-[#2B4C65] font-semibold border-b border-slate-200">
                <tr>
                  <th className="px-5 py-3.5">اسم الدواء</th>
                  <th className="px-5 py-3.5">الفئة</th>
                  <th className="px-5 py-3.5">الشكل الدوائي</th>
                  <th className="px-5 py-3.5">حالة التوافر</th>
                  <th className="px-5 py-3.5">آخر تحديث</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {pharmacyMedicines.map((item) => (
                  <tr
                    key={item.id}
                    className="hover:bg-slate-50/70 transition-colors"
                  >
                    <td className="px-5 py-4">
                      <div className="font-bold text-[#0B3455]">{item.name}</div>
                      {item.arabicName && item.arabicName !== item.name && (
                        <div className="text-xs text-slate-500">
                          {item.arabicName}
                        </div>
                      )}
                    </td>
                    <td className="px-5 py-4 text-xs text-[#2B4C65]">
                      {item.category}
                    </td>
                    <td className="px-5 py-4 text-xs text-slate-500">
                      {item.form || "غير محدد"}
                    </td>
                    <td className="px-5 py-4">
                      <StatusBadge status={item.status} />
                    </td>
                    <td className="px-5 py-4 text-xs text-slate-500">
                      {item.lastUpdated}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

