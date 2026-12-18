import { Link } from "react-router-dom";
import { MapPin, Clock, CheckCircle2, ArrowLeft, Pill } from "lucide-react";

export default function PharmacyCard({ pharmacy }) {
  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 overflow-hidden shadow-xs hover:shadow-md hover:border-[#0E7C7B]/40 transition-all duration-200 flex flex-col">
      {/* صورة الصيدلية */}
      <div className="relative h-40 bg-slate-100 overflow-hidden">
        <img
          src={pharmacy.image}
          alt={pharmacy.name}
          className="w-full h-full object-cover"
          loading="lazy"
        />
        <div className="absolute top-3 right-3 flex items-center gap-1.5">
          {pharmacy.isActive ? (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-emerald-500 text-white shadow-xs">
              <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
              مفتوح الآن • تحديث لحظي
            </span>
          ) : (
            <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-slate-700 text-white shadow-xs">
              مغلق مؤقتاً
            </span>
          )}
        </div>
        <div className="absolute bottom-3 left-3 bg-[#0B3455]/90 text-white text-[11px] font-medium px-2.5 py-1 rounded-lg backdrop-blur-xs">
        {pharmacy.distanceKm} كم ت
        </div>
      </div>

      {/* تفاصيل الصيدلية */}
      <div className="p-5 flex-1 flex flex-col">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="text-base font-bold text-[#0B3455] leading-snug">
            {pharmacy.name}
          </h3>
          {pharmacy.verified && (
            <CheckCircle2
              className="w-5 h-5 text-[#0E7C7B] shrink-0"
              title="صيدلية موثقة"
            />
          )}
        </div>

        <div className="space-y-2 text-sm text-[#2B4C65] mb-4">
          <div className="flex items-center gap-1.5">
            <MapPin className="w-4 h-4 text-[#0E7C7B] shrink-0" />
            <span className="truncate">{pharmacy.area}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Clock className="w-4 h-4 text-slate-400 shrink-0" />
            <span className="text-xs text-slate-500">
              آخر تحديث: {pharmacy.lastUpdated}
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <Pill className="w-4 h-4 text-slate-400 shrink-0" />
            <span className="text-xs text-slate-500">
              {pharmacy.registeredMedicinesCount} أدوية مسجلة
            </span>
          </div>
        </div>

        <div className="mt-auto pt-3 border-t border-slate-100">
          <Link
            to={`/pharmacy/${pharmacy.id}`}
            className="w-full inline-flex items-center justify-center gap-2 bg-[#0B3455]/5 hover:bg-[#0E7C7B] text-[#0B3455] hover:text-white text-sm font-semibold py-2.5 px-4 rounded-xl transition-colors duration-200"
          >
            <span>عرض تفاصيل الصيدلية</span>
            <ArrowLeft className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}

