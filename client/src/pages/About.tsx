/**
 * About Page - صفحة من نحن
 * الهوية: فاخر، أخضر داكن، ذهبي، موثوق
 */
import { useState, useEffect, useRef } from "react";
import { Link } from "wouter";
import { CheckCircle, Target, Eye, Heart, ArrowLeft } from "lucide-react";
import Layout from "@/components/Layout";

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

const values = [
  { icon: "🤝", title: "الأمانة والمصداقية", desc: "نلتزم بالشفافية التامة في جميع تعاملاتنا مع العملاء" },
  { icon: "⚡", title: "الكفاءة والسرعة", desc: "نعمل بكفاءة عالية لتوفير الحلول في أسرع وقت ممكن" },
  { icon: "🛡️", title: "الحماية والسرية", desc: "نحافظ على سرية بيانات عملائنا بأعلى معايير الأمان" },
  { icon: "🎯", title: "التميز والاحترافية", desc: "نسعى دائماً لتقديم أعلى مستويات الجودة في خدماتنا" },
  { icon: "💡", title: "الابتكار المستمر", desc: "نواكب أحدث التطورات في سوق التمويل لخدمة عملائنا بشكل أفضل" },
  { icon: "🌟", title: "رضا العميل أولاً", desc: "مصلحة العميل هي المحرك الأساسي لجميع قراراتنا" },
];

export default function About() {
  const heroRef = useInView();
  const missionRef = useInView();
  const valuesRef = useInView();
  const disclaimerRef = useInView();

  return (
    <Layout>
      {/* Hero */}
      <section className="pt-32 pb-20 brand-gradient relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img src="/manus-storage/about-finance_08b004af.jpg" alt="" className="w-full h-full object-cover" />
        </div>
        <div className="container relative z-10 text-center">
          <div className="inline-flex items-center gap-2 bg-amber-500/20 border border-amber-400/30 rounded-full px-4 py-2 mb-6">
            <span className="text-amber-300 text-sm font-medium" style={{ fontFamily: "'Cairo', sans-serif" }}>
              تعرف علينا
            </span>
          </div>
          <h1 className="text-4xl md:text-5xl font-black text-white mb-6" style={{ fontFamily: "'Cairo', sans-serif" }}>
            من نحن
          </h1>
          <p className="text-green-200 text-lg max-w-3xl mx-auto leading-relaxed" style={{ fontFamily: "'Tajawal', sans-serif" }}>
            شركة وساطة تمويلية متخصصة تربط بين العملاء وجهات التمويل المرخصة في المملكة العربية السعودية
          </p>
        </div>
      </section>

      {/* About Content */}
      <section className="py-20 bg-white">
        <div ref={heroRef.ref} className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div
              className={`transition-all duration-700 ${heroRef.inView ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"}`}
            >
              <span className="text-amber-600 text-sm font-semibold uppercase tracking-wider mb-3 block" style={{ fontFamily: "'Cairo', sans-serif" }}>
                نبذة عنا
              </span>
              <h2 className="section-title mb-6">شريكك الموثوق في رحلتك التمويلية</h2>
              <div className="gold-divider mb-6" style={{ margin: "0 0 1.5rem 0" }} />
              <p className="text-green-700 leading-relaxed mb-6" style={{ fontFamily: "'Tajawal', sans-serif" }}>
                عبد الرحمن الغامدي للحلول التمويلية هي شركة وساطة تمويلية متخصصة تعمل كحلقة وصل بين الأفراد والمؤسسات من جهة، وبين البنوك وشركات التمويل المرخصة في المملكة العربية السعودية من جهة أخرى.
              </p>
              <p className="text-green-700 leading-relaxed mb-6" style={{ fontFamily: "'Tajawal', sans-serif" }}>
                نؤمن بأن كل شخص يستحق الحصول على الحل التمويلي المناسب لاحتياجاته، لذلك نعمل بجد لتقديم استشارات مالية متخصصة ومتابعة شاملة من لحظة تقديم الطلب حتى صدور القرار النهائي.
              </p>
              <p className="text-green-700 leading-relaxed" style={{ fontFamily: "'Tajawal', sans-serif" }}>
                مقرنا الرئيسي في مكة المكرمة – حي الشرائع – مخطط رقم 1، ونخدم العملاء في جميع أنحاء المملكة العربية السعودية.
              </p>
            </div>
            <div
              className={`transition-all duration-700 delay-200 ${heroRef.inView ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"}`}
            >
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src="/manus-storage/about-finance_08b004af.jpg"
                  alt="من نحن"
                  className="w-full h-80 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-green-950/60 to-transparent" />
                <div className="absolute bottom-6 right-6 left-6">
                  <div className="bg-white/95 backdrop-blur rounded-xl p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                        <CheckCircle size={20} className="text-green-700" />
                      </div>
                      <div>
                        <div className="font-bold text-green-900 text-sm" style={{ fontFamily: "'Cairo', sans-serif" }}>وسيط تمويلي معتمد</div>
                        <div className="text-green-600 text-xs" style={{ fontFamily: "'Tajawal', sans-serif" }}>نتعامل مع جهات تمويل مرخصة فقط</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision, Mission, Why */}
      <section className="py-20 bg-gray-50">
        <div ref={missionRef.ref} className="container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Eye,
                title: "رؤيتنا",
                color: "text-blue-600",
                bg: "bg-blue-50",
                border: "border-blue-100",
                text: "أن نكون الشريك التمويلي الأول والأكثر ثقة في المملكة العربية السعودية، ونساهم في تحقيق الأهداف المالية لعملائنا بكفاءة واحترافية.",
              },
              {
                icon: Target,
                title: "رسالتنا",
                color: "text-green-700",
                bg: "bg-green-50",
                border: "border-green-100",
                text: "تقديم حلول تمويلية متكاملة ومتخصصة للأفراد والمؤسسات، من خلال التعاون مع جهات تمويل مرخصة وموثوقة، مع ضمان أعلى معايير الشفافية والأمانة.",
              },
              {
                icon: Heart,
                title: "التزامنا",
                color: "text-amber-600",
                bg: "bg-amber-50",
                border: "border-amber-100",
                text: "نلتزم بوضع مصلحة العميل في المقام الأول، وتقديم خدمة احترافية تتسم بالسرعة والدقة والشفافية في جميع مراحل العملية التمويلية.",
              },
            ].map((item, i) => (
              <div
                key={item.title}
                className={`bg-white rounded-2xl p-8 border ${item.border} shadow-sm card-hover transition-all duration-700 ${
                  missionRef.inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: `${i * 150}ms` }}
              >
                <div className={`w-14 h-14 rounded-xl ${item.bg} flex items-center justify-center mb-5`}>
                  <item.icon size={26} className={item.color} />
                </div>
                <h3 className="font-bold text-green-900 text-xl mb-4" style={{ fontFamily: "'Cairo', sans-serif" }}>
                  {item.title}
                </h3>
                <p className="text-green-600 leading-relaxed" style={{ fontFamily: "'Tajawal', sans-serif" }}>
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-white">
        <div ref={valuesRef.ref} className="container">
          <div className={`text-center mb-14 transition-all duration-700 ${valuesRef.inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
            <span className="text-amber-600 text-sm font-semibold uppercase tracking-wider mb-3 block" style={{ fontFamily: "'Cairo', sans-serif" }}>قيمنا</span>
            <h2 className="section-title mb-4">قيم الشركة</h2>
            <div className="gold-divider" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((v, i) => (
              <div
                key={v.title}
                className={`group flex gap-4 p-6 rounded-2xl border border-green-100 hover:border-amber-200 bg-white hover:bg-amber-50/30 card-hover transition-all duration-700 ${
                  valuesRef.inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                <div className="text-3xl flex-shrink-0">{v.icon}</div>
                <div>
                  <h3 className="font-bold text-green-900 text-base mb-2" style={{ fontFamily: "'Cairo', sans-serif" }}>{v.title}</h3>
                  <p className="text-green-600 text-sm leading-relaxed" style={{ fontFamily: "'Tajawal', sans-serif" }}>{v.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Disclaimer */}
      <section className="py-12 bg-amber-50">
        <div ref={disclaimerRef.ref} className="container">
          <div className={`max-w-4xl mx-auto bg-white rounded-2xl p-8 border border-amber-200 shadow-sm transition-all duration-700 ${disclaimerRef.inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-amber-100 flex items-center justify-center flex-shrink-0">
                <span className="text-2xl">⚠️</span>
              </div>
              <div>
                <h3 className="font-bold text-amber-800 text-lg mb-3" style={{ fontFamily: "'Cairo', sans-serif" }}>
                  تنويه مهم
                </h3>
                <p className="text-amber-700 leading-relaxed" style={{ fontFamily: "'Tajawal', sans-serif" }}>
                  <strong>عبد الرحمن الغامدي للحلول التمويلية هي شركة وساطة تمويلية وليست جهة تمويل مباشرة.</strong> نحن نعمل كوسيط بين العملاء وجهات التمويل المرخصة في المملكة العربية السعودية. جميع قرارات الموافقة على طلبات التمويل تعود حصراً لجهات التمويل المرخصة وتخضع لشروطها وأحكامها.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 brand-gradient">
        <div className="container text-center">
          <h2 className="text-3xl font-black text-white mb-4" style={{ fontFamily: "'Cairo', sans-serif" }}>
            هل أنت مستعد للبدء؟
          </h2>
          <p className="text-green-200 mb-8" style={{ fontFamily: "'Tajawal', sans-serif" }}>
            تواصل معنا اليوم واحصل على استشارة مجانية
          </p>
          <Link href="/contact" className="btn-gold inline-flex items-center gap-2">
            تواصل معنا
            <ArrowLeft size={18} />
          </Link>
        </div>
      </section>
    </Layout>
  );
}
