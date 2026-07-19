/**
 * Navbar - شريط التنقل الرئيسي
 * الهوية: فاخر، أخضر داكن، ذهبي، عربي
 * يتحول من شفاف إلى أبيض عند التمرير
 */
import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, Phone, ChevronDown } from "lucide-react";

const navLinks = [
  { href: "/", label: "الرئيسية" },
  { href: "/about", label: "من نحن" },
  { href: "/services", label: "الخدمات" },
  { href: "/why-us", label: "لماذا نحن" },
  { href: "/steps", label: "خطوات الخدمة" },
  { href: "/faq", label: "الأسئلة الشائعة" },
  { href: "/blog", label: "المدونة" },
  { href: "/contact", label: "تواصل معنا" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location]);

  const isHome = location === "/";

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-50 transition-all duration-300 ${
        scrolled || !isHome
          ? "bg-white/95 backdrop-blur-xl shadow-lg shadow-green-900/10"
          : "bg-transparent"
      }`}
    >
      {/* Art Deco gold accent line */}
      <div
        className={`h-px transition-all duration-500 ${scrolled || !isHome ? "opacity-100" : "opacity-0"}`}
        style={{ background: "linear-gradient(90deg, transparent 0%, oklch(0.72 0.14 82) 30%, oklch(0.85 0.10 85) 50%, oklch(0.72 0.14 82) 70%, transparent 100%)" }}
      />
      <div className="container">
        <nav className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className={`w-12 h-12 rounded-xl overflow-hidden shadow-md flex items-center justify-center border transition-all duration-300 ${scrolled || !isHome ? "bg-white border-amber-200" : "bg-white/10 border-white/20"}`}>
              <img
                src="https://d.top4top.io/p_38524r18l1.jpg"
                alt="شعار الغامدي للحلول التمويلية"
                className="w-10 h-10 object-contain"
              />
            </div>
            <div className="hidden sm:block">
              <div
                className={`font-bold text-base leading-tight transition-colors duration-300 ${
                  scrolled || !isHome ? "text-green-900" : "text-white"
                }`}
                style={{ fontFamily: "'Cairo', sans-serif" }}
              >
                عبد الرحمن الغامدي
              </div>
              <div
                className={`text-xs font-semibold tracking-wide transition-colors duration-300 ${
                  scrolled || !isHome ? "text-amber-600" : "text-amber-300"
                }`}
                style={{ fontFamily: "'Tajawal', sans-serif" }}
              >
                للحلول التمويلية
              </div>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  location === link.href
                    ? scrolled || !isHome
                      ? "bg-green-900 text-white shadow-sm"
                      : "bg-white/20 text-white"
                    : scrolled || !isHome
                    ? "text-green-900 hover:bg-green-50"
                    : "text-white/90 hover:text-white hover:bg-white/15"
                }`}
                style={{ fontFamily: "'Cairo', sans-serif" }}
              >
                {link.label}
                {location === link.href && (scrolled || !isHome) && (
                  <span className="block h-0.5 mt-0.5 rounded-full" style={{ background: "oklch(0.72 0.14 82)" }} />
                )}
              </Link>
            ))}
          </div>

          {/* CTA + Mobile Toggle */}
          <div className="flex items-center gap-3">
            <a
              href="tel:+966507908610"
              className={`hidden md:flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200 ${
                scrolled || !isHome
                  ? "bg-green-900 text-white hover:bg-green-800 border border-amber-400/30"
                  : "bg-white/15 text-white hover:bg-white/25 border border-white/30"
              }`}
              style={{ fontFamily: "'Cairo', sans-serif" }}
            >
              <Phone size={16} />
              اتصل بنا
            </a>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className={`lg:hidden p-2 rounded-lg transition-colors ${
                scrolled || !isHome
                  ? "text-green-900 hover:bg-green-50"
                  : "text-white hover:bg-white/15"
              }`}
              aria-label="القائمة"
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden transition-all duration-300 overflow-hidden ${
          mobileOpen ? "max-h-screen opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="bg-white border-t border-green-100 shadow-xl">
          <div className="container py-4 flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                  location === link.href
                    ? "bg-green-900 text-white"
                    : "text-green-900 hover:bg-green-50"
                }`}
                style={{ fontFamily: "'Cairo', sans-serif" }}
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-2 border-t border-green-100 flex gap-2">
              <a
                href="tel:+966507908610"
                className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-green-900 text-white rounded-lg text-sm font-semibold"
                style={{ fontFamily: "'Cairo', sans-serif" }}
              >
                <Phone size={16} />
                اتصل بنا
              </a>
              <a
                href="https://wa.me/966507908610"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-green-500 text-white rounded-lg text-sm font-semibold"
                style={{ fontFamily: "'Cairo', sans-serif" }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                واتساب
              </a>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
