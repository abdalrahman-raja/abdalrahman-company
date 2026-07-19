import Layout from "@/components/Layout";

export default function Terms() {
  return (
    <Layout>
      <section className="pt-32 pb-20 brand-gradient">
        <div className="container text-center">
          <h1 className="text-4xl font-black text-white mb-4" style={{ fontFamily: "'Cairo', sans-serif" }}>
            الشروط والأحكام
          </h1>
        </div>
      </section>
      <section className="py-16 bg-white">
        <div className="container max-w-4xl">
          <div className="prose prose-green max-w-none" style={{ fontFamily: "'Tajawal', sans-serif" }}>
            <h2 className="text-green-900 font-bold text-xl mb-4" style={{ fontFamily: "'Cairo', sans-serif" }}>القبول بالشروط</h2>
            <p className="text-green-700 leading-relaxed mb-6">
              باستخدام موقع عبد الرحمن الغامدي للحلول التمويلية أو خدماتنا، فإنك توافق على الالتزام بهذه الشروط والأحكام.
            </p>
            <h2 className="text-green-900 font-bold text-xl mb-4" style={{ fontFamily: "'Cairo', sans-serif" }}>طبيعة الخدمة</h2>
            <p className="text-green-700 leading-relaxed mb-6">
              <strong>عبد الرحمن الغامدي للحلول التمويلية هي شركة وساطة تمويلية وليست جهة تمويل مباشرة.</strong> نعمل كوسيط بين العملاء وجهات التمويل المرخصة. جميع قرارات الموافقة على التمويل تعود لجهات التمويل المرخصة وتخضع لشروطها.
            </p>
            <h2 className="text-green-900 font-bold text-xl mb-4" style={{ fontFamily: "'Cairo', sans-serif" }}>التزامات العميل</h2>
            <p className="text-green-700 leading-relaxed mb-6">
              يلتزم العميل بتقديم معلومات صحيحة ودقيقة، وعدم استخدام الخدمة لأغراض غير مشروعة، والالتزام بجميع الأنظمة واللوائح السعودية المعمول بها.
            </p>
            <h2 className="text-green-900 font-bold text-xl mb-4" style={{ fontFamily: "'Cairo', sans-serif" }}>إخلاء المسؤولية</h2>
            <p className="text-green-700 leading-relaxed mb-6">
              لا تتحمل الشركة مسؤولية رفض طلبات التمويل من قبل جهات التمويل، حيث تعود قرارات الموافقة والرفض حصراً لتلك الجهات وفق معاييرها وسياساتها.
            </p>
            <h2 className="text-green-900 font-bold text-xl mb-4" style={{ fontFamily: "'Cairo', sans-serif" }}>القانون المطبق</h2>
            <p className="text-green-700 leading-relaxed">
              تخضع هذه الشروط لأنظمة ولوائح المملكة العربية السعودية، وأي نزاع يُحسم وفق الأنظمة السعودية المعمول بها.
            </p>
          </div>
        </div>
      </section>
    </Layout>
  );
}

