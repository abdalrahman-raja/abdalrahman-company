/**
 * Home Page - الصفحة الرئيسية
 * الهوية: فاخر، أخضر داكن، ذهبي، عربي، موثوق
 * الأقسام: Hero, Stats, Services Preview, Why Us, Steps, Testimonials, Blog, CTA
 */
import { Link } from "wouter";
import { useState, useEffect, useRef } from "react";
import {
  Phone, MessageCircle, ArrowLeft, CheckCircle, Star,
  Shield, Clock, Users, Award, TrendingUp, FileText,
  ChevronLeft, ChevronRight
} from "lucide-react";
import Layout from "@/components/Layout";

// Hook for intersection observer animations
function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true); },
      { threshold }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [threshold]);
  return { ref, inView };
}

const services = [
  { icon: "💼", title: "الاستشارات التمويلية", desc: "نقدم استشارات مالية متخصصة لمساعدتك في اتخاذ القرار الصحيح" },
  { icon: "🏦", title: "التمويل الشخصي", desc: "حلول تمويل شخصي مناسبة لموظفي القطاعين الحكومي والخاص" },
  { icon: "👴", title: "تمويل المتقاعدين", desc: "برامج تمويل مخصصة للمتقاعدين بشروط ميسرة" },
  { icon: "🏛️", title: "تمويل القطاع الحكومي", desc: "حلول تمويلية مصممة خصيصاً لموظفي الجهات الحكومية" },
  { icon: "🏢", title: "تمويل القطاع الخاص", desc: "برامج تمويل للعاملين في القطاع الخاص بمختلف قطاعاته" },
  { icon: "📊", title: "مقارنة العروض", desc: "نقارن أفضل عروض جهات التمويل المرخصة لاختيار الأنسب لك" },
];

const whyUs = [
  { icon: Clock, title: "سرعة دراسة الطلب", desc: "نراجع طلبك بسرعة ونوفر لك الإجابة في أقصر وقت ممكن" },
  { icon: Shield, title: "جهات تمويل مرخصة", desc: "نتعامل حصراً مع جهات تمويل مرخصة من البنك المركزي السعودي" },
  { icon: Award, title: "سرية تامة", desc: "نضمن سرية جميع بياناتك ومعلوماتك الشخصية والمالية" },
  { icon: Users, title: "خدمة عملاء متميزة", desc: "فريق متخصص جاهز للإجابة على استفساراتك في أي وقت" },
  { icon: TrendingUp, title: "متابعة مستمرة", desc: "نتابع طلبك حتى صدور القرار النهائي من جهة التمويل" },
  { icon: FileText, title: "إجراءات إلكترونية", desc: "نوفر إجراءات رقمية سهلة وسريعة دون الحاجة لمراجعات متعددة" },
];

const steps = [
  { num: "01", title: "إرسال الطلب", desc: "أرسل طلبك عبر النموذج الإلكتروني أو تواصل معنا مباشرة" },
  { num: "02", title: "مراجعة البيانات", desc: "يقوم فريقنا بمراجعة بياناتك وتقييم وضعك المالي" },
  { num: "03", title: "اختيار الحل المناسب", desc: "نختار لك أفضل الحلول التمويلية المتاحة من جهات معتمدة" },
  { num: "04", title: "إرسال الطلب للجهة التمويلية", desc: "نرسل طلبك إلى الجهة التمويلية المناسبة بجميع المستندات المطلوبة" },
  { num: "05", title: "متابعة حتى صدور القرار", desc: "نتابع طلبك باستمرار ونبلغك بالتحديثات حتى صدور القرار النهائي" },
];

const testimonials = [
  { name: "محمد العتيبي", role: "موظف حكومي", rating: 5, text: "خدمة ممتازة وسريعة، حصلت على التمويل المناسب في وقت قياسي. الفريق محترف جداً ومتعاون." },
  { name: "سارة الزهراني", role: "موظفة قطاع خاص", rating: 5, text: "تجربة رائعة، ساعدوني في اختيار أفضل عرض تمويلي يناسب راتبي واحتياجاتي. أنصح بهم بشدة." },
  { name: "عبدالله القحطاني", role: "متقاعد", rating: 5, text: "وجدت الحل التمويلي المناسب لي كمتقاعد بفضل فريق الغامدي المتخصص. شكراً جزيلاً." },
  { name: "فاطمة الشمري", role: "صاحبة منشأة", rating: 5, text: "ساعدوني في الحصول على تمويل لتوسعة منشأتي بشروط ممتازة. الخدمة احترافية ومتميزة." },
];

const blogPosts = [
  {
    title: "كيف تختار الحل التمويلي المناسب لك؟",
    category: "ثقافة مالية",
    date: "15 يناير 2025",
    excerpt: "دليل شامل لمساعدتك في اتخاذ قرار تمويلي صحيح يناسب احتياجاتك وقدراتك المالية.",
    image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=600&q=80",
  },
  {
    title: "نصائح ذهبية لإدارة ميزانيتك الشهرية",
    category: "إدارة المال",
    date: "10 يناير 2025",
    excerpt: "تعرف على أفضل الطرق لإدارة ميزانيتك الشهرية وتحقيق أهدافك المالية بكفاءة.",
    image: "https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=600&q=80",
  },
  {
    title: "آخر تحديثات سوق التمويل في السعودية",
    category: "أخبار التمويل",
    date: "5 يناير 2025",
    excerpt: "تابع أحدث التطورات في سوق التمويل السعودي وما تعنيه بالنسبة لك.",
    image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=600&q=80",
  },
];

export default function Home() {
  const statsRef = useInView();
  const servicesRef = useInView();
  const whyRef = useInView();
  const stepsRef = useInView();
  const testimonialsRef = useInView();
  const blogRef = useInView();
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <Layout>
      {/* ===== HERO SECTION ===== */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src="/manus-storage/hero-finance_f4265773.jpg"
            alt="الغامدي للحلول التمويلية"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-l from-green-950/95 via-green-900/80 to-green-950/60" />
          <div className="absolute inset-0 bg-gradient-to-t from-green-950/80 via-transparent to-transparent" />
        </div>

        {/* Decorative Elements */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-amber-400/5 blur-3xl" />
        <div className="absolute bottom-1/4 right-1/3 w-64 h-64 rounded-full bg-green-400/10 blur-2xl" />

        <div className="container relative z-10 pt-24 pb-16">
          <div className="max-w-3xl">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-amber-500/20 border border-amber-400/30 rounded-full px-4 py-2 mb-6 animate-fade-in">
              <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
              <span className="text-amber-300 text-sm font-medium" style={{ fontFamily: "'Cairo', sans-serif" }}>
                وسيط تمويلي معتمد في المملكة العربية السعودية
              </span>
            </div>

            {/* Main Heading */}
            <h1
              className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-6 leading-tight animate-fade-in-up"
              style={{ fontFamily: "'Cairo', sans-serif" }}
            >
              حلول تمويلية{" "}
              <span className="text-gold-gradient">موثوقة</span>
              <br />
              تناسب احتياجاتك
            </h1>

            {/* Description */}
            <p
              className="text-lg text-green-100 mb-8 leading-relaxed max-w-2xl animate-fade-in-up delay-200"
              style={{ fontFamily: "'Tajawal', sans-serif" }}
            >
              نساعد المواطنين والمقيمين في الحصول على الحلول التمويلية المناسبة من خلال التعاون مع جهات تمويل مرخصة في المملكة العربية السعودية.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 mb-12 animate-fade-in-up delay-300">
              <Link
                href="/contact"
                className="btn-gold flex items-center gap-2 shadow-lg"
              >
                قدم طلبك الآن
                <ArrowLeft size={18} />
              </Link>
              <a
                href="https://wa.me/966507908610?text=مرحباً، أود الاستفسار عن الحلول التمويلية"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline-white flex items-center gap-2"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                تواصل عبر واتساب
              </a>
              <a
                href="tel:+966507908610"
                className="btn-outline-white flex items-center gap-2"
              >
                <Phone size={18} />
                اتصل بنا
              </a>
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-wrap gap-6 animate-fade-in-up delay-400">
              {[
                { icon: CheckCircle, text: "جهات تمويل مرخصة" },
                { icon: Shield, text: "سرية تامة" },
                { icon: Clock, text: "استجابة سريعة" },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-2 text-green-200">
                  <Icon size={16} className="text-amber-400" />
                  <span className="text-sm" style={{ fontFamily: "'Tajawal', sans-serif" }}>{text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/50 animate-bounce">
          <span className="text-xs" style={{ fontFamily: "'Tajawal', sans-serif" }}>اكتشف المزيد</span>
          <div className="w-px h-8 bg-white/30" />
        </div>
      </section>

      {/* ===== STATS SECTION ===== */}
      <section className="py-16 bg-white border-b border-green-100 section-geometric-bg">
        <div ref={statsRef.ref} className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { num: "+500", label: "عميل راضٍ", icon: "😊" },
              { num: "+15", label: "جهة تمويل مرخصة", icon: "🏦" },
              { num: "+5", label: "سنوات خبرة", icon: "⭐" },
              { num: "98%", label: "نسبة رضا العملاء", icon: "✅" },
            ].map((stat, i) => (
              <div
                key={stat.label}
                className={`stat-card-luxury transition-all duration-700 ${
                  statsRef.inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                <div className="text-3xl mb-2">{stat.icon}</div>
                <div
                  className="text-3xl md:text-4xl font-black text-luxury-gold mb-1"
                  style={{ fontFamily: "'Cairo', sans-serif" }}
                >
                  {stat.num}
                </div>
                <div className="text-sm text-green-600" style={{ fontFamily: "'Tajawal', sans-serif" }}>
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== SERVICES PREVIEW ===== */}
      <section className="py-20 bg-gradient-to-b from-gray-50 to-white section-geometric-bg">
        <div ref={servicesRef.ref} className="container">
          <div
            className={`text-center mb-14 transition-all duration-700 ${
              servicesRef.inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <span className="text-amber-600 text-sm font-semibold uppercase tracking-wider mb-3 block" style={{ fontFamily: "'Cairo', sans-serif" }}>
              خدماتنا
            </span>
            <h2 className="section-title mb-4">حلول تمويلية متكاملة</h2>
            <div className="artdeco-divider"><span className="text-luxury-gold text-lg">◆</span></div>
            <p className="section-subtitle mt-4 max-w-2xl mx-auto">
              نقدم مجموعة شاملة من الحلول التمويلية المصممة لتلبية احتياجات مختلف شرائح المجتمع
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, i) => (
              <div
                key={service.title}
                className={`group luxury-card p-6 transition-all duration-700 ${
                  servicesRef.inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                <div className="w-14 h-14 rounded-xl bg-green-50 group-hover:bg-amber-50 flex items-center justify-center text-2xl mb-4 transition-colors duration-200">
                  {service.icon}
                </div>
                <h3
                  className="font-bold text-green-900 text-lg mb-2"
                  style={{ fontFamily: "'Cairo', sans-serif" }}
                >
                  {service.title}
                </h3>
                <p className="text-green-600 text-sm leading-relaxed" style={{ fontFamily: "'Tajawal', sans-serif" }}>
                  {service.desc}
                </p>
                <div className="mt-4 flex items-center gap-1 text-amber-600 text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                  <span style={{ fontFamily: "'Cairo', sans-serif" }}>اعرف المزيد</span>
                  <ArrowLeft size={14} />
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link href="/services" className="btn-primary inline-flex items-center gap-2">
              عرض جميع الخدمات
              <ArrowLeft size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* ===== WHY US ===== */}
      <section
        className="py-20 relative overflow-hidden"
        style={{ background: "oklch(0.28 0.08 145)" }}
      >
        <div className="absolute inset-0 opacity-10">
          <img src="/manus-storage/services-bg_224414c9.jpg" alt="" className="w-full h-full object-cover" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-green-950/30 to-green-950/60" />

        <div ref={whyRef.ref} className="container relative z-10">
          <div
            className={`text-center mb-14 transition-all duration-700 ${
              whyRef.inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <span className="text-amber-400 text-sm font-semibold uppercase tracking-wider mb-3 block" style={{ fontFamily: "'Cairo', sans-serif" }}>
              مميزاتنا
            </span>
            <h2 className="text-3xl md:text-4xl font-black text-white mb-4" style={{ fontFamily: "'Cairo', sans-serif" }}>
              لماذا تختارنا؟
            </h2>
            <div className="w-20 h-0.5 bg-amber-400 mx-auto" />
            <p className="text-green-200 mt-4 max-w-2xl mx-auto" style={{ fontFamily: "'Tajawal', sans-serif" }}>
              نتميز بتقديم خدمة احترافية تضع مصلحة العميل في المقام الأول
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {whyUs.map((item, i) => (
              <div
                key={item.title}
                className={`group bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6 hover:bg-white/20 transition-all duration-300 ${
                  whyRef.inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                <div className="w-12 h-12 rounded-xl bg-amber-500/20 border border-amber-400/30 flex items-center justify-center mb-4">
                  <item.icon size={22} className="text-amber-400" />
                </div>
                <h3
                  className="font-bold text-white text-lg mb-2"
                  style={{ fontFamily: "'Cairo', sans-serif" }}
                >
                  {item.title}
                </h3>
                <p className="text-green-200 text-sm leading-relaxed" style={{ fontFamily: "'Tajawal', sans-serif" }}>
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== STEPS ===== */}
      <section className="py-20 bg-white section-geometric-bg">
        <div ref={stepsRef.ref} className="container">
          <div
            className={`text-center mb-14 transition-all duration-700 ${
              stepsRef.inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <span className="text-amber-600 text-sm font-semibold uppercase tracking-wider mb-3 block" style={{ fontFamily: "'Cairo', sans-serif" }}>
              كيف نعمل
            </span>
            <h2 className="section-title mb-4">خطوات الحصول على الخدمة</h2>
            <div className="artdeco-divider"><span className="text-luxury-gold text-lg">◆</span></div>
            <p className="section-subtitle mt-4 max-w-2xl mx-auto">
              عملية بسيطة وشفافة من البداية حتى الحصول على التمويل
            </p>
          </div>

          <div className="relative">
            {/* Connection Line */}
            <div className="hidden lg:block absolute top-10 right-[10%] left-[10%] h-0.5 bg-gradient-to-l from-amber-200 via-amber-400 to-amber-200" />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
              {steps.map((step, i) => (
                <div
                  key={step.num}
                  className={`relative text-center transition-all duration-700 ${
                    stepsRef.inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                  }`}
                  style={{ transitionDelay: `${i * 120}ms` }}
                >
                  <div className="w-20 h-20 rounded-full number-badge-luxury flex items-center justify-center mx-auto mb-4 shadow-lg relative z-10">
                    <span
                      className="text-luxury-gold text-xl font-black"
                      style={{ fontFamily: "'Cairo', sans-serif" }}
                    >
                      {step.num}
                    </span>
                  </div>
                  <h3
                    className="font-bold text-green-900 text-base mb-2"
                    style={{ fontFamily: "'Cairo', sans-serif" }}
                  >
                    {step.title}
                  </h3>
                  <p className="text-green-600 text-sm leading-relaxed" style={{ fontFamily: "'Tajawal', sans-serif" }}>
                    {step.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="text-center mt-12">
            <Link href="/contact" className="btn-primary inline-flex items-center gap-2">
              ابدأ الآن
              <ArrowLeft size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* ===== TESTIMONIALS ===== */}
      <section className="py-20 bg-gradient-to-b from-green-50 to-white">
        <div ref={testimonialsRef.ref} className="container">
          <div
            className={`text-center mb-14 transition-all duration-700 ${
              testimonialsRef.inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <span className="text-amber-600 text-sm font-semibold uppercase tracking-wider mb-3 block" style={{ fontFamily: "'Cairo', sans-serif" }}>
              آراء العملاء
            </span>
            <h2 className="section-title mb-4">ماذا يقول عملاؤنا؟</h2>
            <div className="artdeco-divider"><span className="text-luxury-gold text-lg">◆</span></div>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="relative overflow-hidden">
              {testimonials.map((t, i) => (
                <div
                  key={t.name}
                  className={`transition-all duration-500 ${
                    i === activeTestimonial ? "opacity-100 block" : "opacity-0 hidden"
                  }`}
                >
                  <div className="bg-white rounded-3xl p-8 md:p-12 shadow-xl border border-green-100 text-center">
                    <div className="flex justify-center gap-1 mb-6">
                      {Array.from({ length: t.rating }).map((_, j) => (
                        <Star key={j} size={20} className="text-amber-400 fill-amber-400" />
                      ))}
                    </div>
                    <p
                      className="text-green-800 text-lg leading-relaxed mb-8 italic"
                      style={{ fontFamily: "'Tajawal', sans-serif" }}
                    >
                      "{t.text}"
                    </p>
                    <div>
                      <div
                        className="font-bold text-green-900 text-lg"
                        style={{ fontFamily: "'Cairo', sans-serif" }}
                      >
                        {t.name}
                      </div>
                      <div className="text-amber-600 text-sm mt-1" style={{ fontFamily: "'Tajawal', sans-serif" }}>
                        {t.role}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Dots */}
            <div className="flex justify-center gap-2 mt-6">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveTestimonial(i)}
                  className={`rounded-full transition-all duration-300 ${
                    i === activeTestimonial
                      ? "w-8 h-3 bg-green-800"
                      : "w-3 h-3 bg-green-200 hover:bg-green-300"
                  }`}
                  aria-label={`تقييم ${i + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== BLOG PREVIEW ===== */}
      <section className="py-20 bg-white">
        <div ref={blogRef.ref} className="container">
          <div
            className={`text-center mb-14 transition-all duration-700 ${
              blogRef.inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <span className="text-amber-600 text-sm font-semibold uppercase tracking-wider mb-3 block" style={{ fontFamily: "'Cairo', sans-serif" }}>
              المدونة
            </span>
            <h2 className="section-title mb-4">مقالات ونصائح مالية</h2>
            <div className="artdeco-divider"><span className="text-luxury-gold text-lg">◆</span></div>
            <p className="section-subtitle mt-4 max-w-2xl mx-auto">
              اقرأ أحدث المقالات والنصائح المالية من خبراء الغامدي للحلول التمويلية
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {blogPosts.map((post, i) => (
              <article
                key={post.title}
                className={`group bg-white rounded-2xl overflow-hidden border border-green-100 card-hover shadow-sm transition-all duration-700 ${
                  blogRef.inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                <div className="relative overflow-hidden h-48">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 right-4">
                    <span
                      className="bg-amber-500 text-white text-xs px-3 py-1 rounded-full font-medium"
                      style={{ fontFamily: "'Cairo', sans-serif" }}
                    >
                      {post.category}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <div className="text-green-400 text-xs mb-3" style={{ fontFamily: "'Tajawal', sans-serif" }}>
                    {post.date}
                  </div>
                  <h3
                    className="font-bold text-green-900 text-lg mb-3 group-hover:text-amber-600 transition-colors"
                    style={{ fontFamily: "'Cairo', sans-serif" }}
                  >
                    {post.title}
                  </h3>
                  <p className="text-green-600 text-sm leading-relaxed" style={{ fontFamily: "'Tajawal', sans-serif" }}>
                    {post.excerpt}
                  </p>
                  <div className="mt-4 flex items-center gap-1 text-amber-600 text-sm font-medium">
                    <span style={{ fontFamily: "'Cairo', sans-serif" }}>اقرأ المزيد</span>
                    <ArrowLeft size={14} />
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link href="/blog" className="btn-primary inline-flex items-center gap-2">
              عرض جميع المقالات
              <ArrowLeft size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* ===== CTA SECTION ===== */}
      <section className="py-20 brand-gradient relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <img src="/manus-storage/services-bg_224414c9.jpg" alt="" className="w-full h-full object-cover" />
        </div>
        <div className="container relative z-10 text-center">
          <h2
            className="text-3xl md:text-4xl font-black text-white mb-4"
            style={{ fontFamily: "'Cairo', sans-serif" }}
          >
            ابدأ رحلتك التمويلية اليوم
          </h2>
          <p
            className="text-green-200 text-lg mb-8 max-w-2xl mx-auto"
            style={{ fontFamily: "'Tajawal', sans-serif" }}
          >
            تواصل معنا الآن واحصل على استشارة مجانية لمعرفة أفضل الحلول التمويلية المتاحة لك
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/contact" className="btn-gold flex items-center gap-2 shadow-lg">
              قدم طلبك الآن
              <ArrowLeft size={18} />
            </Link>
            <a
              href="https://wa.me/966507908610"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline-white flex items-center gap-2"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              تواصل عبر واتساب
            </a>
          </div>
        </div>
      </section>
    </Layout>
  );
}
