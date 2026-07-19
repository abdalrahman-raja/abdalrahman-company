/**
 * FAQ Page - صفحة الأسئلة الشائعة
 */
import { useState, useEffect, useRef } from "react";
import { Link } from "wouter";
import { ChevronDown, ArrowLeft } from "lucide-react";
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

const faqs = [
  {
    category: "عام",
    questions: [
      {
        q: "ما هي طبيعة عمل شركة عبد الرحمن الغامدي للحلول التمويلية؟",
        a: "نحن شركة وساطة تمويلية متخصصة، نعمل كحلقة وصل بين الأفراد والمؤسسات من جهة، وبين البنوك وشركات التمويل المرخصة في المملكة العربية السعودية من جهة أخرى. نحن لسنا جهة تمويل مباشرة، بل نساعدك في إيجاد أفضل الحلول التمويلية المتاحة.",
      },
      {
        q: "هل خدماتكم مجانية؟",
        a: "الاستشارة الأولية مجانية تماماً. يمكنك التواصل معنا للحصول على استشارة مجانية دون أي التزام. أما عن رسوم الخدمة، فسيتم توضيحها بشكل كامل وشفاف قبل البدء في أي إجراء.",
      },
      {
        q: "ما هي المناطق التي تخدمونها؟",
        a: "نخدم العملاء في جميع أنحاء المملكة العربية السعودية. مقرنا الرئيسي في مكة المكرمة – الشرائع، ولكن يمكننا خدمتك إلكترونياً من أي مكان في المملكة.",
      },
    ],
  },
  {
    category: "التمويل والأهلية",
    questions: [
      {
        q: "من يمكنه الاستفادة من خدماتكم؟",
        a: "نخدم المواطنين السعوديين والمقيمين في المملكة، سواء كانوا موظفين في القطاع الحكومي أو الخاص، أو متقاعدين، أو أصحاب مؤسسات ومنشآت.",
      },
      {
        q: "ما هي شروط الحصول على التمويل؟",
        a: "تختلف الشروط حسب نوع التمويل وجهة التمويل المختارة. بشكل عام، يشترط وجود مصدر دخل ثابت، وعدم وجود تعثرات مالية سابقة. سيقوم فريقنا بتقييم وضعك وإخبارك بالشروط المحددة.",
      },
      {
        q: "ما هي المبالغ التمويلية المتاحة؟",
        a: "تتفاوت المبالغ التمويلية حسب نوع التمويل والجهة التمويلية ووضعك المالي. يمكن أن تتراوح من مبالغ صغيرة إلى مبالغ كبيرة. سيساعدك فريقنا في تحديد المبلغ المناسب لوضعك.",
      },
      {
        q: "هل يمكن للمقيمين الاستفادة من التمويل؟",
        a: "نعم، بعض جهات التمويل توفر حلولاً للمقيمين في المملكة. تختلف الشروط والمتطلبات عن المواطنين. تواصل معنا لمعرفة الخيارات المتاحة لوضعك.",
      },
    ],
  },
  {
    category: "الإجراءات والوثائق",
    questions: [
      {
        q: "ما هي المستندات المطلوبة للتقديم؟",
        a: "المستندات الأساسية عادةً تشمل: الهوية الوطنية أو الإقامة، كشف الراتب أو مصدر الدخل، كشف الحساب البنكي لآخر 3-6 أشهر، وشهادة العمل. قد تختلف المتطلبات حسب نوع التمويل.",
      },
      {
        q: "كم يستغرق وقت معالجة الطلب؟",
        a: "يعتمد الوقت على نوع التمويل وجهة التمويل المختارة. في معظم الحالات، نستطيع تقديم رأي أولي خلال 24-48 ساعة. أما القرار النهائي من جهة التمويل فقد يستغرق من بضعة أيام إلى أسبوعين.",
      },
      {
        q: "هل يمكن تقديم الطلب إلكترونياً؟",
        a: "نعم، يمكنك تقديم طلبك عبر نموذج التواصل الإلكتروني على موقعنا، أو عبر واتساب، أو الاتصال المباشر. نوفر إجراءات رقمية سهلة لتوفير وقتك وجهدك.",
      },
    ],
  },
  {
    category: "الضمانات والأمان",
    questions: [
      {
        q: "هل بياناتي آمنة معكم؟",
        a: "نعم، نلتزم بأعلى معايير الأمان والسرية في التعامل مع بيانات عملائنا. جميع المعلومات الشخصية والمالية تُعامل بسرية تامة ولا تُشارك مع أي جهة غير مرخصة.",
      },
      {
        q: "هل الجهات التمويلية التي تتعاملون معها موثوقة؟",
        a: "نعم، نتعامل حصراً مع جهات تمويل مرخصة ومعتمدة من البنك المركزي السعودي (ساما). جميع الجهات التي نتعامل معها تعمل وفق الأنظمة واللوائح السعودية.",
      },
      {
        q: "ماذا يحدث إذا رُفض طلبي؟",
        a: "في حالة رفض الطلب من جهة تمويل معينة، سنعمل معك على استكشاف خيارات بديلة مع جهات تمويل أخرى، أو نساعدك في تحسين وضعك المالي للتقديم مستقبلاً.",
      },
    ],
  },
];

export default function FAQ() {
  const [openItems, setOpenItems] = useState<string[]>([]);
  const faqRef = useInView();

  const toggle = (id: string) => {
    setOpenItems((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  return (
    <Layout>
      <section className="pt-32 pb-20 brand-gradient relative overflow-hidden">
        <div className="container relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl font-black text-white mb-6" style={{ fontFamily: "'Cairo', sans-serif" }}>
            الأسئلة الشائعة
          </h1>
          <p className="text-green-200 text-lg max-w-3xl mx-auto leading-relaxed" style={{ fontFamily: "'Tajawal', sans-serif" }}>
            إجابات على أكثر الأسئلة شيوعاً حول خدماتنا التمويلية
          </p>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div ref={faqRef.ref} className="container max-w-4xl">
          {faqs.map((cat, ci) => (
            <div
              key={cat.category}
              className={`mb-10 transition-all duration-700 ${faqRef.inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
              style={{ transitionDelay: `${ci * 100}ms` }}
            >
              <h2
                className="text-xl font-bold text-green-900 mb-5 flex items-center gap-3"
                style={{ fontFamily: "'Cairo', sans-serif" }}
              >
                <span className="w-8 h-8 rounded-lg bg-amber-500 flex items-center justify-center text-white text-sm font-bold">
                  {ci + 1}
                </span>
                {cat.category}
              </h2>
              <div className="space-y-3">
                {cat.questions.map((item, qi) => {
                  const id = `${ci}-${qi}`;
                  const isOpen = openItems.includes(id);
                  return (
                    <div
                      key={id}
                      className={`bg-white rounded-2xl border transition-all duration-200 overflow-hidden ${
                        isOpen ? "border-green-300 shadow-md" : "border-green-100 hover:border-green-200"
                      }`}
                    >
                      <button
                        onClick={() => toggle(id)}
                        className="w-full flex items-center justify-between p-6 text-right"
                      >
                        <span
                          className={`font-semibold text-base transition-colors ${isOpen ? "text-green-800" : "text-green-900"}`}
                          style={{ fontFamily: "'Cairo', sans-serif" }}
                        >
                          {item.q}
                        </span>
                        <ChevronDown
                          size={20}
                          className={`text-green-600 flex-shrink-0 mr-4 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
                        />
                      </button>
                      <div
                        className={`transition-all duration-300 overflow-hidden ${isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"}`}
                      >
                        <div className="px-6 pb-6 border-t border-green-50 pt-4">
                          <p className="text-green-600 leading-relaxed" style={{ fontFamily: "'Tajawal', sans-serif" }}>
                            {item.a}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="py-16 bg-white border-t border-green-100">
        <div className="container text-center">
          <h2 className="text-2xl font-bold text-green-900 mb-4" style={{ fontFamily: "'Cairo', sans-serif" }}>
            لم تجد إجابة لسؤالك؟
          </h2>
          <p className="text-green-600 mb-8" style={{ fontFamily: "'Tajawal', sans-serif" }}>
            تواصل معنا مباشرة وسيسعدنا الإجابة على جميع استفساراتك
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/contact" className="btn-primary inline-flex items-center gap-2">
              تواصل معنا
              <ArrowLeft size={18} />
            </Link>
            <a
              href="https://wa.me/966507908610"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold inline-flex items-center gap-2"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              واتساب
            </a>
          </div>
        </div>
      </section>
    </Layout>
  );
}
