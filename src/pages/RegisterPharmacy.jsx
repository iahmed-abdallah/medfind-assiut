import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Building2,
  User,
  Phone,
  Mail,
  MapPin,
  Lock,
  CheckCircle2,
  AlertCircle,
  ArrowLeft,
} from "lucide-react";
import { ASSIUT_AREAS } from "../data/pharmacies";
import { useMedFind } from "../context/MedFindContext";

const INITIAL_FORM = {
  name: "",
  managerName: "",
  phone: "",
  email: "",
  area: "",
  address: "",
  password: "",
  confirmPassword: "",
  hours: "9:00 ص - 11:00 م",
  is24_7: false,
  hasDelivery: false,
  acceptedTerms: false,
};

export default function RegisterPharmacy() {
  const { registerPharmacy } = useMedFind();
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [createdPharmacy, setCreatedPharmacy] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const areaOptions = ASSIUT_AREAS.filter((area) => area !== "الكل");

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validate = () => {
    const nextErrors = {};

    if (!formData.name.trim()) {
      nextErrors.name = "يرجى إدخال اسم الصيدلية.";
    }
    if (!formData.managerName.trim()) {
      nextErrors.managerName = "يرجى إدخال اسم المسؤول.";
    }
    if (!/^01[0-2,5]{1}[0-9]{8}$/.test(formData.phone.trim())) {
      nextErrors.phone = "يرجى إدخال رقم هاتف مصري صحيح (11 رقماً يبدأ بـ 01).";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = "يرجى إدخال بريد إلكتروني صحيح.";
    }
    if (!formData.area) {
      nextErrors.area = "يرجى اختيار المنطقة داخل أسيوط.";
    }
    if (formData.address.trim().length < 6) {
      nextErrors.address = "يرجى إدخال عنوان وصفي واضح.";
    }
    if (formData.password.length < 6) {
      nextErrors.password = "كلمة المرور يجب ألا تقل عن 6 أحرف.";
    }
    if (formData.confirmPassword !== formData.password) {
      nextErrors.confirmPassword = "كلمتا المرور غير متطابقتين.";
    }
    if (!formData.acceptedTerms) {
      nextErrors.acceptedTerms = "يجب الموافقة على الشروط والأحكام للمتابعة.";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    try {
      const newPh = await registerPharmacy(formData);
      setCreatedPharmacy(newPh);
      setFormData(INITIAL_FORM);
    } finally {
      setSubmitting(false);
    }
  };

  if (createdPharmacy) {
    return (
      <div className="max-w-xl mx-auto px-4 py-16">
        <div className="bg-white rounded-3xl border border-slate-200/80 p-8 sm:p-10 text-center space-y-5 shadow-xs">
          <div className="w-16 h-16 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-9 h-9" />
          </div>
          <h1 className="text-2xl font-bold text-[#0B3455]">
            تم تسجيل الصيدلية بنجاح!
          </h1>
          <p className="text-sm text-[#2B4C65] leading-relaxed">
            تمت إضافة <strong>{createdPharmacy.name}</strong> في منطقة{" "}
            <strong>{createdPharmacy.area}</strong> وحفظها في المنصة.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Link
              to="/dashboard"
              className="inline-flex items-center gap-2 bg-[#0E7C7B] hover:bg-[#0A5F5E] text-white text-sm font-semibold px-5 py-2.5 rounded-xl transition-colors"
            >
              <span>الانتقال إلى لوحة التحكم</span>
              <ArrowLeft className="w-4 h-4" />
            </Link>
            <Link
              to={`/search?q=${encodeURIComponent(createdPharmacy.name)}`}
              className="inline-flex items-center gap-2 bg-slate-100 hover:bg-slate-200 text-[#0B3455] text-sm font-semibold px-5 py-2.5 rounded-xl transition-colors"
            >
              عرض الصيدلية في نتائج البحث
            </Link>
            <button type="button" onClick={() => setCreatedPharmacy(null)} className="text-sm font-semibold text-[#0E7C7B]">
              تسجيل صيدلية أخرى
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
      <div className="text-center space-y-2">
        <h1 className="text-2xl sm:text-3xl font-bold text-[#0B3455]">
          سجّل صيدليتك في MedFind
        </h1>
        <p className="text-sm text-[#2B4C65]">
          انضم إلى المنصة وساعد سكان محافظة أسيوط في الوصول إلى الأدوية المتوفرة لديك.
        </p>
      </div>

      <div className="flex items-start gap-2.5 bg-amber-50 border border-amber-200 text-amber-800 rounded-xl p-3.5 text-xs">
        <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
        <span>
          سيتم حفظ الصيدلية في قاعدة بيانات المنصة عند اتصال الخادم.
        </span>
      </div>

      <form
        onSubmit={handleSubmit}
        noValidate
        className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 shadow-xs space-y-5"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {/* اسم الصيدلية */}
          <div>
            <label className="block text-xs font-semibold text-[#0B3455] mb-1.5">
              اسم الصيدلية
            </label>
            <div className="flex items-center gap-2 px-3 py-2.5 bg-slate-50 rounded-xl border border-slate-200 focus-within:border-[#0E7C7B]">
              <Building2 className="w-4 h-4 text-slate-400 shrink-0" />
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="مثال: صيدلية النور"
                className="w-full bg-transparent text-sm text-[#0B3455] focus:outline-none"
              />
            </div>
            {errors.name && (
              <p className="text-xs text-rose-600 mt-1">{errors.name}</p>
            )}
          </div>

          {/* اسم المسؤول */}
          <div>
            <label className="block text-xs font-semibold text-[#0B3455] mb-1.5">
              اسم المسؤول
            </label>
            <div className="flex items-center gap-2 px-3 py-2.5 bg-slate-50 rounded-xl border border-slate-200 focus-within:border-[#0E7C7B]">
              <User className="w-4 h-4 text-slate-400 shrink-0" />
              <input
                type="text"
                name="managerName"
                value={formData.managerName}
                onChange={handleChange}
                placeholder="د. الاسم الكامل"
                className="w-full bg-transparent text-sm text-[#0B3455] focus:outline-none"
              />
            </div>
            {errors.managerName && (
              <p className="text-xs text-rose-600 mt-1">{errors.managerName}</p>
            )}
          </div>

          {/* رقم الهاتف */}
          <div>
            <label className="block text-xs font-semibold text-[#0B3455] mb-1.5">
              رقم الهاتف
            </label>
            <div className="flex items-center gap-2 px-3 py-2.5 bg-slate-50 rounded-xl border border-slate-200 focus-within:border-[#0E7C7B]">
              <Phone className="w-4 h-4 text-slate-400 shrink-0" />
              <input
                type="tel"
                name="phone"
                dir="ltr"
                value={formData.phone}
                onChange={handleChange}
                placeholder="01000000000"
                className="w-full bg-transparent text-sm text-[#0B3455] text-right focus:outline-none"
              />
            </div>
            {errors.phone && (
              <p className="text-xs text-rose-600 mt-1">{errors.phone}</p>
            )}
          </div>

          {/* البريد الإلكتروني */}
          <div>
            <label className="block text-xs font-semibold text-[#0B3455] mb-1.5">
              البريد الإلكتروني
            </label>
            <div className="flex items-center gap-2 px-3 py-2.5 bg-slate-50 rounded-xl border border-slate-200 focus-within:border-[#0E7C7B]">
              <Mail className="w-4 h-4 text-slate-400 shrink-0" />
              <input
                type="email"
                name="email"
                dir="ltr"
                value={formData.email}
                onChange={handleChange}
                placeholder="pharmacy@example.com"
                className="w-full bg-transparent text-sm text-[#0B3455] text-right focus:outline-none"
              />
            </div>
            {errors.email && (
              <p className="text-xs text-rose-600 mt-1">{errors.email}</p>
            )}
          </div>

          {/* المنطقة */}
          <div>
            <label className="block text-xs font-semibold text-[#0B3455] mb-1.5">
              المنطقة داخل أسيوط
            </label>
            <div className="flex items-center gap-2 px-3 py-2.5 bg-slate-50 rounded-xl border border-slate-200 focus-within:border-[#0E7C7B]">
              <MapPin className="w-4 h-4 text-[#0E7C7B] shrink-0" />
              <select
                name="area"
                value={formData.area}
                onChange={handleChange}
                className="w-full bg-transparent text-sm text-[#0B3455] focus:outline-none cursor-pointer"
              >
                <option value="">اختر المنطقة...</option>
                {areaOptions.map((area) => (
                  <option key={area} value={area}>
                    {area}
                  </option>
                ))}
              </select>
            </div>
            {errors.area && (
              <p className="text-xs text-rose-600 mt-1">{errors.area}</p>
            )}
          </div>

          {/* العنوان */}
          <div>
            <label className="block text-xs font-semibold text-[#0B3455] mb-1.5">
              العنوان الوصفي
            </label>
            <input
              type="text"
              name="address"
              value={formData.address}
              onChange={handleChange}
              placeholder="الشارع، أقرب علامة مميزة..."
              className="w-full px-3.5 py-2.5 bg-slate-50 rounded-xl border border-slate-200 text-sm text-[#0B3455] focus:outline-none focus:border-[#0E7C7B]"
            />
            {errors.address && (
              <p className="text-xs text-rose-600 mt-1">{errors.address}</p>
            )}
          </div>

          {/* كلمة المرور */}
          <div>
            <label className="block text-xs font-semibold text-[#0B3455] mb-1.5">
              كلمة المرور
            </label>
            <div className="flex items-center gap-2 px-3 py-2.5 bg-slate-50 rounded-xl border border-slate-200 focus-within:border-[#0E7C7B]">
              <Lock className="w-4 h-4 text-slate-400 shrink-0" />
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="••••••••"
                className="w-full bg-transparent text-sm text-[#0B3455] focus:outline-none"
              />
            </div>
            {errors.password && (
              <p className="text-xs text-rose-600 mt-1">{errors.password}</p>
            )}
          </div>

          {/* تأكيد كلمة المرور */}
          <div>
            <label className="block text-xs font-semibold text-[#0B3455] mb-1.5">
              تأكيد كلمة المرور
            </label>
            <div className="flex items-center gap-2 px-3 py-2.5 bg-slate-50 rounded-xl border border-slate-200 focus-within:border-[#0E7C7B]">
              <Lock className="w-4 h-4 text-slate-400 shrink-0" />
              <input
                type="password"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                placeholder="••••••••"
                className="w-full bg-transparent text-sm text-[#0B3455] focus:outline-none"
              />
            </div>
            {errors.confirmPassword && (
              <p className="text-xs text-rose-600 mt-1">
                {errors.confirmPassword}
              </p>
            )}
          </div>
        </div>

        {/* الموافقة على الشروط */}
        <div className="pt-2">
          <label className="inline-flex items-start gap-2.5 cursor-pointer text-xs text-[#2B4C65]">
            <input
              type="checkbox"
              name="acceptedTerms"
              checked={formData.acceptedTerms}
              onChange={handleChange}
              className="mt-0.5 rounded border-slate-300 text-[#0E7C7B] focus:ring-[#0E7C7B]"
            />
            <span>
              أوافق على الشروط والأحكام وأقر بأن هذه البيانات تُستخدم لأغراض العرض النشط فقط.
            </span>
          </label>
          {errors.acceptedTerms && (
            <p className="text-xs text-rose-600 mt-1">{errors.acceptedTerms}</p>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <input name="hours" value={formData.hours} onChange={handleChange} placeholder="ساعات العمل" className="px-3 py-2.5 bg-slate-50 rounded-xl border border-slate-200 text-sm" />
          <label className="flex items-center gap-2 text-sm"><input type="checkbox" name="is24_7" checked={formData.is24_7} onChange={handleChange} /> تعمل 24 ساعة</label>
          <label className="flex items-center gap-2 text-sm"><input type="checkbox" name="hasDelivery" checked={formData.hasDelivery} onChange={handleChange} /> توفر التوصيل</label>
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="w-full bg-[#0E7C7B] hover:bg-[#0A5F5E] text-white text-sm font-bold py-3.5 rounded-xl shadow-sm transition-colors cursor-pointer"
        >
          {submitting ? "جارٍ الحفظ…" : "تسجيل الصيدلية"}
        </button>
      </form>
    </div>
  );
}

