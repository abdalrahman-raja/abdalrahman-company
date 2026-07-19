/**
 * Services Page - صفحة الخدمات
 */
import { useState, useEffect, useRef } from "react";
import { Link } from "wouter";
import { ArrowLeft, CheckCircle } from "lucide-react";
import Layout from "@/components/Layout";

function useInView(threshold = 0.1) {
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
  {
    icon: "💼",
    title: "الاستشارات التمويلية",
    desc: "نقدم استشارات مالية متخصصة ومجانية لمساعدتك في فهم خياراتك التمويلية واتخاذ القرار الصحيح.",
    features: ["تقييم الوضع المالي", "مقارنة الخيارات المتاحة", "توجيه احترافي مجاني", "خطة تمويلية مخصصة"],
    target: "جميع الفئات",
    color: "bg-blue-50 border-blue-100",
    iconBg: "bg-blue-100",
  },
  {
    icon: "🏦",
    title: "التمويل الشخصي",
    desc: "حلول تمويل شخصي مناسبة لموظفي القطاعين الحكومي والخاص بأفضل الشروط والأسعار.",
    features: ["مبالغ تمويل مرنة", "فترات سداد مناسبة", "إجراءات سريعة", "بدون ضامن في بعض الحالات"],
    target: "الموظفون",
    color: "bg-green-50 border-green-100",
    iconBg: "bg-green-100",
  },
  {
    icon: "👴",
    title: "تمويل المتقاعدين",
    desc: "برامج تمويل مخصصة للمتقاعدين بشروط ميسرة تناسب الدخل التقاعدي.",
    features: ["شروط خاصة للمتقاعدين", "أقساط مناسبة للراتب التقاعدي", "إجراءات مبسطة", "متابعة شخصية"],
    target: "المتقاعدون",
    color: "bg-amber-50 border-amber-100",
    iconBg: "bg-amber-100",
  },
  {
    icon: "🇸🇦",
    title: "حلول تمويل للمواطنين",
    desc: "برامج تمويلية متنوعة مصممة خصيصاً للمواطنين السعوديين بمختلف شرائحهم.",
    features: ["برامج متنوعة", "شروط تفضيلية", "تمويل سريع", "خدمة شاملة"],
    target: "المواطنون السعوديون",
    color: "bg-emerald-50 border-emerald-100",
    iconBg: "bg-emerald-100",
  },
  {
    icon: "🌍",
    title: "حلول تمويل للمقيمين",
    desc: "حلول تمويلية مناسبة للمقيمين في المملكة العربية السعودية وفق الأنظمة المعتمدة.",
    features: ["تمويل للمقيمين المؤهلين", "شروط واضحة ومحددة", "متابعة متخصصة", "حلول مرنة"],
    target: "المقيمون",
    color: "bg-purple-50 border-purple-100",
    iconBg: "bg-purple-100",
  },
  {
    icon: "🏛️",
    title: "تمويل القطاع الحكومي",
    desc: "حلول تمويلية مصممة خصيصاً لموظفي الجهات الحكومية بأفضل الشروط.",
    features: ["شروط تفضيلية للحكوميين", "مبالغ أعلى", "فترات سداد أطول", "إجراءات مبسطة"],
    target: "موظفو الحكومة",
    color: "bg-sky-50 border-sky-100",
    iconBg: "bg-sky-100",
  },
  {
    icon: "🏢",
    title: "تمويل القطاع الخاص",
    desc: "برامج تمويل للعاملين في القطاع الخاص بمختلف قطاعاته وشركاته.",
    features: ["تمويل للشركات المعتمدة", "شروط تنافسية", "مرونة في المبالغ", "سرعة في الإنجاز"],
    target: "موظفو القطاع الخاص",
    color: "bg-orange-50 border-orange-100",
    iconBg: "bg-orange-100",
  },
  {
    icon: "📋",
    title: "متابعة الطلب",
    desc: "نتابع طلبك بشكل مستمر حتى اكتمال جميع الإجراءات وصدور القرار النهائي.",
    features: ["تحديثات منتظمة", "تواصل مستمر", "حل المشكلات فوراً", "إشعارات فورية"],
    target: "جميع العملاء",
    color: "bg-teal-50 border-teal-100",
    iconBg: "bg-teal-100",
  },
  {
    icon: "📊",
    title: "مقارنة العروض التمويلية",
    desc: "نقارن أفضل عروض جهات التمويل المرخصة لاختيار الأنسب لوضعك المالي.",
    features: ["مقارنة شاملة للعروض", "تحليل الشروط والأسعار", "توصية بالأفضل", "توفير الوقت والجهد"],
    target: "جميع الفئات",
    color: "bg-rose-50 border-rose-100",
    iconBg: "bg-rose-100",
  },
];

export default function Services() {
  const heroRef = useInView();
  const servicesRef = useInView();

  return (
    <Layout>
      {/* Hero */}
      <section className="pt-32 pb-20 brand-gradient relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img src="/manus-storage/services-bg_224414c9.jpg" alt="" className="w-full h-full object-cover" />
        </div>
        <div className="container relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl font-black text-white mb-6" style={{ fontFamily: "'Cairo', sans-serif" }}>
            خدماتنا
          </h1>
          <p className="text-green-200 text-lg max-w-3xl mx-auto leading-relaxed" style={{ fontFamily: "'Tajawal', sans-serif" }}>
            مجموعة شاملة من الحلول التمويلية المصممة لتلبية احتياجات مختلف شرائح المجتمع
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-gray-50">
        <div ref={servicesRef.ref} className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, i) => (
              <div
                key={service.title}
                className={`bg-white rounded-2xl p-8 border ${service.color} card-hover shadow-sm transition-all duration-700 ${
                  servicesRef.inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: `${i * 60}ms` }}
              >
                <div className={`w-16 h-16 rounded-2xl ${service.iconBg} flex items-center justify-center text-3xl mb-5`}>
                  {service.icon}
                </div>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-bold text-green-900 text-xl" style={{ fontFamily: "'Cairo', sans-serif" }}>
                    {service.title}
                  </h3>
                  <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full" style={{ fontFamily: "'Tajawal', sans-serif" }}>
                    {service.target}
                  </span>
                </div>
                <p className="text-green-600 text-sm leading-relaxed mb-5" style={{ fontFamily: "'Tajawal', sans-serif" }}>
                  {service.desc}
                </p>
                <ul className="space-y-2">
                  {service.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-green-700">
                      <CheckCircle size={14} className="text-green-500 flex-shrink-0" />
                      <span style={{ fontFamily: "'Tajawal', sans-serif" }}>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 brand-gradient">
        <div className="container text-center">
          <h2 className="text-3xl font-black text-white mb-4" style={{ fontFamily: "'Cairo', sans-serif" }}>
            هل تحتاج إلى استشارة؟
          </h2>
          <p className="text-green-200 mb-8" style={{ fontFamily: "'Tajawal', sans-serif" }}>
            تواصل معنا الآن واحصل على استشارة مجانية لمعرفة الخدمة المناسبة لك
          </p>
          <Link href="/contact" className="btn-gold inline-flex items-center gap-2">
            تواصل معنا الآن
            <ArrowLeft size={18} />
          </Link>
        </div>
      </section>
    </Layout>
  );
}
