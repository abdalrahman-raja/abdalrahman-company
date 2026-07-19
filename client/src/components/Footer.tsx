/**
 * Footer - تذييل الصفحة
 * الهوية: أخضر داكن، ذهبي، روابط واضحة، إخلاء مسؤولية
 */
import { Link } from "wouter";
import { Phone, Mail, MapPin, Facebook, Twitter, Instagram, Linkedin } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-green-950 text-white relative overflow-hidden" style={{ fontFamily: "'Tajawal', sans-serif" }}>
      {/* Art Deco top border */}
      <div className="h-px w-full" style={{ background: "linear-gradient(90deg, transparent 0%, oklch(0.72 0.14 82 / 0.5) 20%, oklch(0.85 0.10 85) 50%, oklch(0.72 0.14 82 / 0.5) 80%, transparent 100%)" }} />
      {/* Geometric background pattern */}
      <div className="absolute inset-0 pointer-events-none" style={{
        backgroundImage: "repeating-linear-gradient(45deg, transparent, transparent 60px, oklch(0.72 0.14 82 / 0.03) 60px, oklch(0.72 0.14 82 / 0.03) 61px)",
        opacity: 1
      }} />
      {/* Main Footer */}
      <div className="container py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-12 h-12 rounded-xl bg-white/10 border border-amber-400/20 flex items-center justify-center">
                <img src="https://d.top4top.io/p_38524r18l1.jpg" alt="الشعار" className="w-9 h-9 object-contain" />
              </div>
              <div>
                <div className="font-bold text-base text-white" style={{ fontFamily: "'Cairo', sans-serif" }}>عبد الرحمن الغامدي</div>
                <div className="text-xs font-semibold tracking-wide" style={{ fontFamily: "'Tajawal', sans-serif", color: "oklch(0.72 0.14 82)" }}>للحلول التمويلية</div>
              </div>
            </div>
            <p className="text-green-200 text-sm leading-relaxed mb-5">
              نساعد المواطنين والمقيمين في الحصول على الحلول التمويلية المناسبة من خلال التعاون مع جهات تمويل مرخصة في المملكة العربية السعودية.
            </p>
            <div className="flex gap-3">
              {[
                { icon: Facebook, href: "#", label: "فيسبوك" },
                { icon: Twitter, href: "#", label: "تويتر" },
                { icon: Instagram, href: "#", label: "إنستغرام" },
                { icon: Linkedin, href: "#", label: "لينكدإن" },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 rounded-lg bg-white/10 hover:bg-amber-500 flex items-center justify-center transition-colors duration-200"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-base mb-5 flex items-center gap-2" style={{ fontFamily: "'Cairo', sans-serif", color: "oklch(0.72 0.14 82)" }}>
              <span className="w-4 h-px" style={{ background: "oklch(0.72 0.14 82)" }} />
              روابط سريعة
            </h3>
            <ul className="space-y-3">
              {[
                { href: "/", label: "الرئيسية" },
                { href: "/about", label: "من نحن" },
                { href: "/services", label: "الخدمات" },
                { href: "/why-us", label: "لماذا نحن" },
                { href: "/steps", label: "خطوات الخدمة" },
                { href: "/faq", label: "الأسئلة الشائعة" },
              ].map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} className="text-green-200 hover:text-amber-400 text-sm transition-colors duration-200 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500 flex-shrink-0" />
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-bold text-base mb-5 flex items-center gap-2" style={{ fontFamily: "'Cairo', sans-serif", color: "oklch(0.72 0.14 82)" }}>
              <span className="w-4 h-px" style={{ background: "oklch(0.72 0.14 82)" }} />
              خدماتنا
            </h3>
            <ul className="space-y-3">
              {[
                "الاستشارات التمويلية",
                "التمويل الشخصي",
                "تمويل المتقاعدين",
                "تمويل القطاع الحكومي",
                "تمويل القطاع الخاص",
                "مقارنة العروض التمويلية",
              ].map((service) => (
                <li key={service}>
                  <Link href="/services" className="text-green-200 hover:text-amber-400 text-sm transition-colors duration-200 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500 flex-shrink-0" />
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-bold text-base mb-5 flex items-center gap-2" style={{ fontFamily: "'Cairo', sans-serif", color: "oklch(0.72 0.14 82)" }}>
              <span className="w-4 h-px" style={{ background: "oklch(0.72 0.14 82)" }} />
              تواصل معنا
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-amber-400 flex-shrink-0 mt-0.5" />
                <span className="text-green-200 text-sm">مكة المكرمة – الشرائع – مخطط رقم 1</span>
              </li>
              <li>
                <a href="tel:+966507908610" className="flex items-center gap-3 text-green-200 hover:text-amber-400 text-sm transition-colors">
                  <Phone size={18} className="text-amber-400 flex-shrink-0" />
                  <span dir="ltr">+966 50 790 8610</span>
                </a>
              </li>
              <li>
                <a href="mailto:info@alghamdi-finance.com" className="flex items-center gap-3 text-green-200 hover:text-amber-400 text-sm transition-colors">
                  <Mail size={18} className="text-amber-400 flex-shrink-0" />
                  <span>info@alghamdi-finance.com</span>
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Disclaimer */}
      <div className="relative border-t border-green-800/50">
        <div className="absolute top-0 left-0 right-0 h-px" style={{ background: "linear-gradient(90deg, transparent, oklch(0.72 0.14 82 / 0.3), transparent)" }} />
        <div className="container py-6">
          <div className="bg-green-900/50 rounded-xl p-4 mb-6">
            <p className="text-green-300 text-xs leading-relaxed text-center">
              <strong style={{ color: "oklch(0.72 0.14 82)" }}>إخلاء مسؤولية:</strong> عبد الرحمن الغامدي للحلول التمويلية هي شركة وساطة تمويلية وليست جهة تمويل مباشرة. جميع الطلبات تخضع لشروط وأحكام جهات التمويل المرخصة في المملكة العربية السعودية. الموافقة على الطلبات تعود حصراً لجهات التمويل المرخصة.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-green-400 text-xs text-center">
              © {currentYear} عبد الرحمن الغامدي للحلول التمويلية. جميع الحقوق محفوظة.
            </p>
            <div className="flex gap-4">
              <Link href="/privacy" className="text-green-400 hover:text-amber-400 text-xs transition-colors">سياسة الخصوصية</Link>
              <Link href="/terms" className="text-green-400 hover:text-amber-400 text-xs transition-colors">الشروط والأحكام</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
