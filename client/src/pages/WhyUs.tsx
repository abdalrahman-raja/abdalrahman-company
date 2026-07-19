/**
 * Why Us Page - صفحة لماذا نحن
 */
import { useState, useEffect, useRef } from "react";
import { Link } from "wouter";
import { Clock, Shield, Award, Users, TrendingUp, FileText, CheckCircle, ArrowLeft } from "lucide-react";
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

const advantages = [
  {
    icon: Clock,
    title: "سرعة دراسة الطلب",
    desc: "نراجع طلبك في أسرع وقت ممكن ونوفر لك الإجابة خلال 24 ساعة في معظم الحالات.",
    details: ["مراجعة فورية للطلبات", "رد سريع على الاستفسارات", "إجراءات مبسطة وسريعة", "لا انتظار طويل"],
    color: "text-blue-600",
    bg: "bg-blue-50",
  },
  {
    icon: Shield,
    title: "جهات تمويل مرخصة",
    desc: "نتعامل حصراً مع جهات تمويل مرخصة ومعتمدة من البنك المركزي السعودي (ساما).",
    details: ["جهات مرخصة من ساما", "شروط واضحة وشفافة", "حماية قانونية للعميل", "ضمان الموثوقية"],
    color: "text-green-700",
    bg: "bg-green-50",
  },
  {
    icon: Award,
    title: "سرية تامة",
    desc: "نضمن سرية جميع بياناتك ومعلوماتك الشخصية والمالية بأعلى معايير الأمان.",
    details: ["حماية البيانات الشخصية", "سرية المعلومات المالية", "أنظمة أمان متقدمة", "التزام بالخصوصية"],
    color: "text-amber-600",
    bg: "bg-amber-50",
  },
  {
    icon: Users,
    title: "خدمة عملاء متميزة",
    desc: "فريق متخصص من المستشارين الماليين جاهز للإجابة على استفساراتك في أي وقت.",
    details: ["فريق متخصص ومحترف", "تواصل مستمر مع العميل", "حلول مخصصة لكل حالة", "دعم ما بعد الخدمة"],
    color: "text-purple-600",
    bg: "bg-purple-50",
  },
  {
    icon: TrendingUp,
    title: "متابعة مستمرة",
    desc: "نتابع طلبك باستمرار ونبلغك بجميع التحديثات حتى صدور القرار النهائي.",
    details: ["تحديثات منتظمة للعميل", "متابعة مع جهة التمويل", "حل أي عقبات فورياً", "إشعارات تلقائية"],
    color: "text-teal-600",
    bg: "bg-teal-50",
  },
  {
    icon: FileText,
    title: "إجراءات إلكترونية سهلة",
    desc: "نوفر إجراءات رقمية سهلة وسريعة دون الحاجة لمراجعات متعددة أو أوراق كثيرة.",
    details: ["تقديم إلكتروني سهل", "رفع المستندات رقمياً", "متابعة الطلب أونلاين", "توفير الوقت والجهد"],
    color: "text-rose-600",
    bg: "bg-rose-50",
  },
];

export default function WhyUs() {
  const heroRef = useInView();
  const advRef = useInView();
  const statsRef = useInView();

  return (
    <Layout>
      <section className="pt-32 pb-20 brand-gradient relative overflow-hidden">
        <div className="container relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl font-black text-white mb-6" style={{ fontFamily: "'Cairo', sans-serif" }}>
            لماذا تختارنا؟
          </h1>
          <p className="text-green-200 text-lg max-w-3xl mx-auto leading-relaxed" style={{ fontFamily: "'Tajawal', sans-serif" }}>
            نتميز بتقديم خدمة احترافية تضع مصلحة العميل في المقام الأول مع ضمان أعلى معايير الجودة والموثوقية
          </p>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div ref={advRef.ref} className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {advantages.map((adv, i) => (
              <div
                key={adv.title}
                className={`bg-white rounded-2xl p-8 border border-gray-100 card-hover shadow-sm transition-all duration-700 ${
                  advRef.inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                <div className={`w-14 h-14 rounded-xl ${adv.bg} flex items-center justify-center mb-5`}>
                  <adv.icon size={26} className={adv.color} />
                </div>
                <h3 className="font-bold text-green-900 text-xl mb-3" style={{ fontFamily: "'Cairo', sans-serif" }}>
                  {adv.title}
                </h3>
                <p className="text-green-600 text-sm leading-relaxed mb-5" style={{ fontFamily: "'Tajawal', sans-serif" }}>
                  {adv.desc}
                </p>
                <ul className="space-y-2">
                  {adv.details.map((d) => (
                    <li key={d} className="flex items-center gap-2 text-sm text-green-700">
                      <CheckCircle size={14} className="text-green-500 flex-shrink-0" />
                      <span style={{ fontFamily: "'Tajawal', sans-serif" }}>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div ref={statsRef.ref} className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { num: "+500", label: "عميل راضٍ", icon: "😊" },
              { num: "+15", label: "جهة تمويل مرخصة", icon: "🏦" },
              { num: "98%", label: "نسبة رضا العملاء", icon: "⭐" },
              { num: "+5", label: "سنوات خبرة", icon: "🏆" },
            ].map((s, i) => (
              <div
                key={s.label}
                className={`transition-all duration-700 ${statsRef.inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                <div className="text-4xl mb-3">{s.icon}</div>
                <div className="text-4xl font-black text-green-900 mb-2" style={{ fontFamily: "'Cairo', sans-serif" }}>{s.num}</div>
                <div className="text-green-600 text-sm" style={{ fontFamily: "'Tajawal', sans-serif" }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 brand-gradient">
        <div className="container text-center">
          <h2 className="text-3xl font-black text-white mb-4" style={{ fontFamily: "'Cairo', sans-serif" }}>
            اختبر الفرق بنفسك
          </h2>
          <p className="text-green-200 mb-8" style={{ fontFamily: "'Tajawal', sans-serif" }}>
            تواصل معنا اليوم واحصل على استشارة مجانية
          </p>
          <Link href="/contact" className="btn-gold inline-flex items-center gap-2">
            ابدأ الآن
            <ArrowLeft size={18} />
          </Link>
        </div>
      </section>
    </Layout>
  );
}
