import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import {
  Search,
  LayoutDashboard,
  PlusCircle,
  Menu,
  X,
} from "lucide-react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinkClass = ({ isActive }) =>
    `px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-200 ${
      isActive
        ? "bg-[#0E7C7B]/10 text-[#0E7C7B]"
        : "text-[#0B3455]/80 hover:text-[#0B3455] hover:bg-slate-100"
    }`;

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* الشعار */}
          <Link
            to="/"
            onClick={closeMenu}
            className="flex items-center gap-2.5 group"
          >
            <img
              src="/logo.jpeg"
              alt="MedFind Logo"
              className="w-10 h-10 object-contain rounded-lg transition-transform duration-200 group-hover:scale-105"
            />
            <div className="flex flex-col leading-tight">
              <div className="flex items-center gap-2">
                <span className="text-lg font-bold tracking-tight" dir="ltr">
                  <span className="text-[#0B3455]">Med</span>
                  <span className="text-[#0E7C7B]">Find</span>
                </span>
                <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded-full bg-amber-50 text-amber-700 border border-amber-200">
                  تجريبي
                </span>
              </div>
              <span className="text-xs text-[#2B4C65]">محافظة أسيوط</span>
            </div>
          </Link>

          {/* روابط سطح المكتب */}
          <nav className="hidden md:flex items-center gap-2">
            <NavLink to="/" end className={navLinkClass}>
              الرئيسية
            </NavLink>
            <NavLink to="/search" className={navLinkClass}>
              <span className="flex items-center gap-1.5">
                <Search className="w-4 h-4" />
                ابحث عن دوائك
              </span>
            </NavLink>
            <NavLink to="/dashboard" className={navLinkClass}>
              <span className="flex items-center gap-1.5">
                <LayoutDashboard className="w-4 h-4" />
                لوحة الصيدلية
              </span>
            </NavLink>
          </nav>

          {/* زر تسجيل صيدلية (سطح المكتب) */}
          <div className="hidden md:flex items-center gap-3">
            <Link
              to="/register"
              className="inline-flex items-center gap-2 bg-[#0E7C7B] hover:bg-[#0A5F5E] text-white text-sm font-semibold px-4 py-2.5 rounded-xl shadow-sm transition-all duration-200"
            >
              <PlusCircle className="w-4 h-4" />
              سجّل صيدليتك
            </Link>
          </div>

          {/* زر القائمة للموبايل */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="md:hidden p-2 rounded-lg text-[#0B3455] hover:bg-slate-100 transition-colors"
            aria-label="فتح القائمة"
          >
            {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* قائمة الموبايل */}
      {menuOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-2 shadow-md">
          <NavLink
            to="/"
            end
            onClick={closeMenu}
            className={({ isActive }) =>
              `block px-4 py-2.5 rounded-xl text-sm font-medium ${
                isActive
                  ? "bg-[#0E7C7B]/10 text-[#0E7C7B]"
                  : "text-[#0B3455] hover:bg-slate-100"
              }`
            }
          >
            الرئيسية
          </NavLink>
          <NavLink
            to="/search"
            onClick={closeMenu}
            className={({ isActive }) =>
              `flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium ${
                isActive
                  ? "bg-[#0E7C7B]/10 text-[#0E7C7B]"
                  : "text-[#0B3455] hover:bg-slate-100"
              }`
            }
          >
            <Search className="w-4 h-4" />
            ابحث عن دوائك
          </NavLink>
          <NavLink
            to="/dashboard"
            onClick={closeMenu}
            className={({ isActive }) =>
              `flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium ${
                isActive
                  ? "bg-[#0E7C7B]/10 text-[#0E7C7B]"
                  : "text-[#0B3455] hover:bg-slate-100"
              }`
            }
          >
            <LayoutDashboard className="w-4 h-4" />
            لوحة الصيدلية
          </NavLink>
          <div className="pt-2 border-t border-slate-100">
            <Link
              to="/register"
              onClick={closeMenu}
              className="flex items-center justify-center gap-2 w-full bg-[#0E7C7B] hover:bg-[#0A5F5E] text-white text-sm font-semibold px-4 py-2.5 rounded-xl transition-colors"
            >
              <PlusCircle className="w-4 h-4" />
              سجّل صيدليتك الآن
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}