import { Link } from "react-router-dom";
import { Mail, Phone, MapPin, ShieldAlert } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#0B3455] text-white mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* نبذة عن المنصة */}
          <div className="space-y-4">
            <Link to="/" className="inline-flex items-center gap-2.5 bg-white px-3 py-2 rounded-xl">
              <img
                src="/logo.jpeg"
                alt="MedFind Logo"
                className="w-8 h-8 object-contain"
              />
              <span className="text-lg font-bold tracking-tight" dir="ltr">
                <span className="text-[#0B3455]">Med</span>
                <span className="text-[#0E7C7B]">Find</span>
              </span>
            </Link>
            <p className="text-sm text-slate-300 leading-relaxed">
              منصة إلكترونية تساعد سكان محافظة أسيوط في الوصول إلى الصيدليات التي يتوفر لديها الدواء المطلوب، من خلال البحث وعرض المواقع وحالة التوافر.
            </p>
            <div className="flex items-start gap-2 text-xs text-amber-200 bg-white/5 border border-amber-300/20 rounded-xl p-3">
              <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5 text-amber-300" />
              <span>
                نسخة عرض تجريبية: جميع الصيدليات والأدوية وحالات التوافر المعروضة هي بيانات افتراضية (Mock Data) وليست مخزوناً حقيقياً.
              </span>
            </div>
          </div>

          {/* روابط الصفحات */}
          <div>
            <h3 className="text-sm font-bold text-white mb-4">روابط سريعة</h3>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li>
                <Link to="/" className="hover:text-[#0E7C7B] transition-colors">
                  الصفحة الرئيسية
                </Link>
              </li>
              <li>
                <Link to="/search" className="hover:text-[#0E7C7B] transition-colors">
                  ابحث عن دوائك
                </Link>
              </li>
              <li>
                <Link to="/register" className="hover:text-[#0E7C7B] transition-colors">
                  انضم إلينا كصيدلية
                </Link>
              </li>
              <li>
                <Link to="/dashboard" className="hover:text-[#0E7C7B] transition-colors">
                  لوحة تحكم الصيدلية
                </Link>
              </li>
            </ul>
          </div>

          {/* تواصل معنا (تجريبي) */}
          <div>
            <h3 className="text-sm font-bold text-white mb-4">تواصل معنا</h3>
            <ul className="space-y-3 text-sm text-slate-300">
              <li className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-[#0E7C7B] shrink-0" />
                <span>محافظة أسيوط، مصر (نطاق العرض التجريبي)</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#0E7C7B] shrink-0" />
                <span dir="ltr">0100-000-0000 (تجريبي)</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#0E7C7B] shrink-0" />
                <span>contact@medfind-demo.local</span>
              </li>
            </ul>
          </div>

          {/* السياسات */}
          <div>
            <h3 className="text-sm font-bold text-white mb-4">معلومات قانونية</h3>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li>
                <a
                  href="#privacy"
                  onClick={(e) => e.preventDefault()}
                  className="hover:text-[#0E7C7B] transition-colors"
                >
                  سياسة الخصوصية (قريباً)
                </a>
              </li>
              <li>
                <a
                  href="#terms"
                  onClick={(e) => e.preventDefault()}
                  className="hover:text-[#0E7C7B] transition-colors"
                >
                  الشروط والأحكام (قريباً)
                </a>
              </li>
            </ul>
            <p className="text-xs text-slate-400 mt-4 leading-relaxed">
              لا تقدم المنصة أي تشخيص طبي أو وصفات علاجية أو بدائل دوائية.
            </p>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} MedFind | محافظة أسيوط. جميع الحقوق محفوظة.</p>
          <p>واجهة أمامية تجريبية (Front-End Mock Data)</p>
        </div>
      </div>
    </footer>
  );
}