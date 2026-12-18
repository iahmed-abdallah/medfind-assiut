import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Search,
  MapPin,
  Clock,
  CheckCircle2,
  Building2,
  ArrowLeft,
  ShieldAlert,
  Sparkles,
  PhoneCall,
} from "lucide-react";
import { ASSIUT_AREAS } from "../data/pharmacies";
import { DEMO_STATS } from "../data/dashboard";
import { useMedFind } from "../context/MedFindContext";
import PharmacyCard from "../components/PharmacyCard";

export default function Home() {
  const [query, setQuery] = useState("");
  const [selectedArea, setSelectedArea] = useState("الكل");
  const navigate = useNavigate();
  const { pharmacies } = useMedFind();

  const featuredPharmacies = pharmacies.slice(0, 6);

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (query.trim()) params.set("q", query.trim());
    if (selectedArea && selectedArea !== "الكل") params.set("area", selectedArea);
    navigate(`/search?${params.toString()}`);
  };

  const steps = [
    {
      num: "1",
      title: "ابحث عن الدواء",
      desc: "اكتب اسم الدواء الذي تبحث عنه واختر منطقتك داخل محافظة أسيوط.",
      Icon: Search,
    },
    {
      num: "2",
      title: "استعرض الصيدليات المتوفر لديها",
      desc: "شاهد الصيدليات القريبة، حالة توافر الدواء التجريبية، ووقت آخر تحديث.",
      Icon: MapPin,
    },
    {
      num: "3",
      title: "اختر الصيدلية وتواصل معها",
      desc: "تصفح تفاصيل الصيدلية المختارة وتواصل معها بسهولة لتوفير وقتك.",
      Icon: PhoneCall,
    },
  ];

  const features = [
    {
      title: "توفير الوقت والمجهود",
      desc: "بدلاً من التنقل بين أكثر من صيدلية، اعرف مكان توافر الدواء من مكانك.",
      Icon: Clock,
    },
    {
      title: "الوصول إلى الصيدليات القريبة",
      desc: "تصفية سريعة حسب المناطق والأحياء داخل مدينة أسيوط وما حولها.",
      Icon: MapPin,
    },
    {
      title: "سهولة البحث عن الأدوية",
      desc: "واجهة بحث واضحة وبسيطة باللغتين العربية والإنجليزية.",
      Icon: Search,
    },
    {
      title: "عرض حالة توافر الدواء",
      desc: "شارات ملونة واضحة توضح الحالة (متوفر، غير متوفر، يحتاج إلى تحديث).",
      Icon: CheckCircle2,
    },
    {
      title: "مساعدة الصيدليات على الوصول لعملاء جدد",
      desc: "لوحة تحكم حديثة تسهل على الصيدليات تحديث بياناتها والوصول للباحثين.",
      Icon: Building2,
    },
  ];

  return (
    <div className="space-y-16 pb-16">
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-white via-[#F8FAFC] to-[#F8FAFC] border-b border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0E7C7B]/10 text-[#0E7C7B] text-xs font-semibold border border-[#0E7C7B]/20">
              <Sparkles className="w-3.5 h-3.5" />
              <span>منصة MedFind التجريبية - محافظة أسيوط</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-bold text-[#0B3455] leading-tight">
              دواؤك أقرب مما تتخيل
            </h1>

            <p className="text-base sm:text-lg text-[#2B4C65] leading-relaxed max-w-2xl mx-auto">
              ابحث عن دوائك، واعرف أقرب صيدلية يتوفر بها، ووفر وقتك ومجهودك.
            </p>

            {/* مربع البحث */}
            <form
              onSubmit={handleSearch}
              className="bg-white p-2.5 sm:p-3 rounded-2xl shadow-lg shadow-slate-200/60 border border-slate-200 flex flex-col sm:flex-row gap-2.5 mt-6"
            >
              <div className="flex-1 flex items-center gap-2.5 px-3 py-2 bg-slate-50 rounded-xl border border-slate-100 focus-within:border-[#0E7C7B] transition-colors">
                <Search className="w-5 h-5 text-slate-400 shrink-0" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="اكتب اسم الدواء الذي تبحث عنه..."
                  className="w-full bg-transparent text-sm text-[#0B3455] placeholder:text-slate-400 focus:outline-none"
                />
              </div>

              <div className="sm:w-48 flex items-center gap-2 px-3 py-2 bg-slate-50 rounded-xl border border-slate-100 focus-within:border-[#0E7C7B] transition-colors">
                <MapPin className="w-4 h-4 text-[#0E7C7B] shrink-0" />
                <select
                  value={selectedArea}
                  onChange={(e) => setSelectedArea(e.target.value)}
                  className="w-full bg-transparent text-sm text-[#0B3455] focus:outline-none cursor-pointer"
                >
                  {ASSIUT_AREAS.map((area) => (
                    <option key={area} value={area}>
                      {area}
                    </option>
                  ))}
                </select>
              </div>

              <button
                type="submit"
                className="bg-[#0E7C7B] hover:bg-[#0A5F5E] text-white text-sm font-semibold px-6 py-3 rounded-xl transition-colors cursor-pointer shrink-0"
              >
                ابحث الآن
              </button>
            </form>

            {/* أزرار سريعة */}
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <Link
                to="/search"
                className="inline-flex items-center gap-2 bg-[#0B3455] hover:bg-[#164A73] text-white text-sm font-semibold px-5 py-2.5 rounded-xl transition-colors"
              >
                <Search className="w-4 h-4" />
                ابحث عن دوائك
              </Link>
              <a
                href="#pharmacies-section"
                className="inline-flex items-center gap-2 bg-white hover:bg-slate-50 text-[#0B3455] border border-slate-200 text-sm font-semibold px-5 py-2.5 rounded-xl transition-colors"
              >
                استكشف الصيدليات
              </a>
              <Link
                to="/register"
                className="inline-flex items-center gap-2 bg-[#0E7C7B]/10 hover:bg-[#0E7C7B]/20 text-[#0E7C7B] text-sm font-semibold px-5 py-2.5 rounded-xl transition-colors"
              >
                انضم إلينا كصيدلية
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. كيف تعمل المنصة؟ */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#0B3455] mb-3">
            كيف تعمل منصة MedFind؟
          </h2>
          <p className="text-sm sm:text-base text-[#2B4C65]">
            ثلاث خطوات بسيطة للوصول إلى حالة توافر الدواء في الصيدليات القريبة منك.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {steps.map(({ num, title, desc, Icon }) => (
            <div
              key={num}
              className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs hover:shadow-md transition-shadow relative"
            >
              <span className="absolute top-5 left-5 text-3xl font-bold text-slate-100 select-none">
                0{num}
              </span>
              <div className="w-12 h-12 rounded-xl bg-[#0E7C7B]/10 text-[#0E7C7B] flex items-center justify-center mb-4">
                <Icon className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-[#0B3455] mb-2">{title}</h3>
              <p className="text-sm text-[#2B4C65] leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. مميزات المنصة */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl border border-slate-200/80 p-8 sm:p-10 shadow-xs">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0B3455] mb-3">
              لماذا تستخدم MedFind؟
            </h2>
            <p className="text-sm text-[#2B4C65]">
              مصممة لتسهيل البحث عن توافر الأدوية وربط المستخدمين بالصيدليات داخل أسيوط.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map(({ title, desc, Icon }) => (
              <div
                key={title}
                className="flex items-start gap-4 p-4 rounded-2xl hover:bg-slate-50 transition-colors"
              >
                <div className="w-10 h-10 rounded-xl bg-[#0B3455]/5 text-[#0B3455] flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-[#0B3455] mb-1">
                    {title}
                  </h3>
                  <p className="text-sm text-[#2B4C65] leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. قسم الصيدليات التجريبية */}
      <section
        id="pharmacies-section"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-20"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0B3455] mb-2">
              صيدليات تجريبية في أسيوط
            </h2>
            <p className="text-sm text-[#2B4C65]">
              نماذج عرض افتراضية (Mock Data) لاختبار البحث وتصفح الصيدليات.
            </p>
          </div>
          <Link
            to="/search"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0E7C7B] hover:text-[#0A5F5E] transition-colors"
          >
            <span>عرض كل النتائج</span>
            <ArrowLeft className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredPharmacies.map((pharmacy) => (
            <PharmacyCard key={pharmacy.id} pharmacy={pharmacy} />
          ))}
        </div>
      </section>

      {/* 5. إحصائيات العرض التجريبية */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#0B3455] rounded-3xl p-8 sm:p-10 text-white">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <div>
              <h2 className="text-2xl font-bold mb-1">
                نظرة على بيانات العرض التجريبية
              </h2>
              <p className="text-sm text-slate-300">
                هذه الأرقام تجريبية لأغراض اختبار الواجهة وليست إحصائيات سوق حقيقية.
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-400/15 text-amber-200 text-xs font-medium border border-amber-300/30 w-fit">
              <ShieldAlert className="w-4 h-4" />
              Mock Data
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {DEMO_STATS.map((stat) => (
              <div
                key={stat.id}
                className="bg-white/5 border border-white/10 rounded-2xl p-6 text-center"
              >
                <div className="text-3xl sm:text-4xl font-bold text-[#2dd4bf] mb-2">
                  {stat.value}
                </div>
                <div className="text-sm font-semibold text-white mb-1">
                  {stat.label}
                </div>
                <div className="text-xs text-slate-300">{stat.note}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. دعوة للصيدليات */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-l from-[#0E7C7B] to-[#0B3455] rounded-3xl p-8 sm:p-12 text-white text-center space-y-5 shadow-md">
          <h2 className="text-2xl sm:text-3xl font-bold">هل تمتلك صيدلية؟</h2>
          <p className="text-sm sm:text-base text-slate-100 max-w-2xl mx-auto leading-relaxed">
            انضم إلى منصتنا وساعد العملاء في الوصول إلى الأدوية المتوفرة لديك بسرعة وشفافية.
          </p>
          <div className="pt-2">
            <Link
              to="/register"
              className="inline-flex items-center gap-2 bg-white text-[#0B3455] hover:bg-slate-100 text-sm font-bold px-7 py-3.5 rounded-xl shadow-sm transition-colors"
            >
              <span>سجّل صيدليتك الآن</span>
              <ArrowLeft className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}