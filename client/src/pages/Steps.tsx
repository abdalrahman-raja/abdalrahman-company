/**
 * Steps Page - صفحة خطوات الخدمة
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

const steps = [
  {
    num: "01",
    title: "إرسال الطلب",
    desc: "أرسل طلبك عبر النموذج الإلكتروني أو تواصل معنا مباشرة عبر الهاتف أو واتساب.",
    details: ["ملء نموذج الطلب الإلكتروني", "إرفاق المستندات المطلوبة", "تحديد نوع التمويل المطلوب", "ذكر المبلغ المطلوب"],
    icon: "📝",
    color: "from-blue-500 to-blue-600",
  },
  {
    num: "02",
    title: "مراجعة البيانات",
    desc: "يقوم فريقنا المتخصص بمراجعة بياناتك وتقييم وضعك المالي لتحديد أفضل الخيارات المتاحة.",
    details: ["مراجعة المستندات المقدمة", "تقييم الوضع المالي", "التحقق من الأهلية", "تحديد الخيارات المناسبة"],
    icon: "🔍",
    color: "from-green-600 to-green-700",
  },
  {
    num: "03",
    title: "اختيار الحل المناسب",
    desc: "نختار لك أفضل الحلول التمويلية المتاحة من جهات معتمدة ونعرضها عليك مع شرح تفصيلي.",
    details: ["مقارنة العروض المتاحة", "شرح الشروط والأحكام", "توصية بالأفضل لوضعك", "الحصول على موافقتك"],
    icon: "✅",
    color: "from-amber-500 to-amber-600",
  },
  {
    num: "04",
    title: "إرسال الطلب للجهة التمويلية",
    desc: "نرسل طلبك إلى الجهة التمويلية المناسبة بجميع المستندات والمعلومات المطلوبة.",
    details: ["تجهيز ملف الطلب كاملاً", "إرسال للجهة التمويلية", "متابعة استلام الطلب", "التنسيق مع الجهة"],
    icon: "📤",
    color: "from-purple-500 to-purple-600",
  },
  {
    num: "05",
    title: "متابعة حتى صدور القرار",
    desc: "نتابع طلبك باستمرار ونبلغك بجميع التحديثات حتى صدور القرار النهائي من جهة التمويل.",
    details: ["متابعة يومية للطلب", "إشعارك بكل تحديث", "حل أي عقبات فورياً", "إبلاغك بالقرار النهائي"],
    icon: "🎯",
    color: "from-teal-500 to-teal-600",
  },
];

export default function Steps() {
  const stepsRef = useInView();
  const docsRef = useInView();

  return (
    <Layout>
      <section className="pt-32 pb-20 brand-gradient relative overflow-hidden">
        <div className="container relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl font-black text-white mb-6" style={{ fontFamily: "'Cairo', sans-serif" }}>
            خطوات الحصول على الخدمة
          </h1>
          <p className="text-green-200 text-lg max-w-3xl mx-auto leading-relaxed" style={{ fontFamily: "'Tajawal', sans-serif" }}>
            عملية بسيطة وشفافة من البداية حتى الحصول على التمويل
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div ref={stepsRef.ref} className="container">
          <div className="max-w-4xl mx-auto">
            {steps.map((step, i) => (
              <div
                key={step.num}
                className={`flex gap-6 mb-12 last:mb-0 transition-all duration-700 ${
                  stepsRef.inView ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"
                }`}
                style={{ transitionDelay: `${i * 150}ms` }}
              >
                {/* Step Number & Line */}
                <div className="flex flex-col items-center">
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center text-white flex-shrink-0 shadow-lg`}>
                    <span className="text-2xl">{step.icon}</span>
                  </div>
                  {i < steps.length - 1 && (
                    <div className="w-0.5 flex-1 mt-3 bg-gradient-to-b from-green-200 to-transparent min-h-8" />
                  )}
                </div>

                {/* Content */}
                <div className="flex-1 pb-8">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-amber-500 font-black text-lg" style={{ fontFamily: "'Cairo', sans-serif" }}>
                      الخطوة {step.num}
                    </span>
                  </div>
                  <h3 className="font-bold text-green-900 text-2xl mb-3" style={{ fontFamily: "'Cairo', sans-serif" }}>
                    {step.title}
                  </h3>
                  <p className="text-green-600 leading-relaxed mb-5" style={{ fontFamily: "'Tajawal', sans-serif" }}>
                    {step.desc}
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    {step.details.map((d) => (
                      <div key={d} className="flex items-center gap-2 text-sm text-green-700">
                        <CheckCircle size={14} className="text-green-500 flex-shrink-0" />
                        <span style={{ fontFamily: "'Tajawal', sans-serif" }}>{d}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Required Documents */}
      <section className="py-16 bg-gray-50">
        <div ref={docsRef.ref} className="container">
          <div className={`text-center mb-12 transition-all duration-700 ${docsRef.inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
            <h2 className="section-title mb-4">المستندات المطلوبة عادةً</h2>
            <div className="gold-divider" />
          </div>
          <div className={`max-w-3xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-4 transition-all duration-700 delay-200 ${docsRef.inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
            {[
              "الهوية الوطنية / الإقامة",
              "كشف راتب أو مصدر دخل",
              "كشف حساب بنكي (3-6 أشهر)",
              "عقد العمل (إن وجد)",
              "شهادة راتب من جهة العمل",
              "أي مستندات إضافية حسب الحالة",
            ].map((doc) => (
              <div key={doc} className="flex items-center gap-3 bg-white p-4 rounded-xl border border-green-100">
                <CheckCircle size={18} className="text-green-600 flex-shrink-0" />
                <span className="text-green-800 text-sm" style={{ fontFamily: "'Tajawal', sans-serif" }}>{doc}</span>
              </div>
            ))}
          </div>
          <p className="text-center text-green-500 text-sm mt-6" style={{ fontFamily: "'Tajawal', sans-serif" }}>
            * قد تختلف المستندات المطلوبة حسب نوع التمويل وجهة التمويل المختارة
          </p>
        </div>
      </section>

      <section className="py-16 brand-gradient">
        <div className="container text-center">
          <h2 className="text-3xl font-black text-white mb-4" style={{ fontFamily: "'Cairo', sans-serif" }}>
            ابدأ الخطوة الأولى الآن
          </h2>
          <p className="text-green-200 mb-8" style={{ fontFamily: "'Tajawal', sans-serif" }}>
            تواصل معنا وسنرشدك خلال جميع الخطوات
          </p>
          <Link href="/contact" className="btn-gold inline-flex items-center gap-2">
            قدم طلبك الآن
            <ArrowLeft size={18} />
          </Link>
        </div>
      </section>
    </Layout>
  );
}

