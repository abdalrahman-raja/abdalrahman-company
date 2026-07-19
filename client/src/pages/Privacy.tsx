import Layout from "@/components/Layout";

export default function Privacy() {
  return (
    <Layout>
      <section className="pt-32 pb-20 brand-gradient">
        <div className="container text-center">
          <h1 className="text-4xl font-black text-white mb-4" style={{ fontFamily: "'Cairo', sans-serif" }}>
            سياسة الخصوصية
          </h1>
        </div>
      </section>
      <section className="py-16 bg-white">
        <div className="container max-w-4xl">
          <div className="prose prose-green max-w-none" style={{ fontFamily: "'Tajawal', sans-serif" }}>
            <h2 className="text-green-900 font-bold text-xl mb-4" style={{ fontFamily: "'Cairo', sans-serif" }}>مقدمة</h2>
            <p className="text-green-700 leading-relaxed mb-6">
              تلتزم شركة عبد الرحمن الغامدي للحلول التمويلية بحماية خصوصية عملائها. توضح هذه السياسة كيفية جمع معلوماتك الشخصية واستخدامها وحمايتها.
            </p>
            <h2 className="text-green-900 font-bold text-xl mb-4" style={{ fontFamily: "'Cairo', sans-serif" }}>المعلومات التي نجمعها</h2>
            <p className="text-green-700 leading-relaxed mb-6">
              نجمع المعلومات التي تقدمها لنا طوعاً عند التواصل معنا أو تقديم طلب، بما في ذلك: الاسم، رقم الجوال، البريد الإلكتروني، والمعلومات المالية اللازمة لتقديم الخدمة.
            </p>
            <h2 className="text-green-900 font-bold text-xl mb-4" style={{ fontFamily: "'Cairo', sans-serif" }}>كيف نستخدم معلوماتك</h2>
            <p className="text-green-700 leading-relaxed mb-6">
              نستخدم معلوماتك حصراً لتقديم الخدمات التمويلية المطلوبة، والتواصل معك بشأن طلبك، وتحسين خدماتنا. لا نشارك معلوماتك مع أطراف ثالثة إلا في حدود ما تقتضيه الخدمة المطلوبة.
            </p>
            <h2 className="text-green-900 font-bold text-xl mb-4" style={{ fontFamily: "'Cairo', sans-serif" }}>حماية البيانات</h2>
            <p className="text-green-700 leading-relaxed mb-6">
              نطبق أعلى معايير الأمان لحماية بياناتك من الوصول غير المصرح به أو الإفصاح أو التعديل أو الحذف.
            </p>
            <h2 className="text-green-900 font-bold text-xl mb-4" style={{ fontFamily: "'Cairo', sans-serif" }}>التواصل معنا</h2>
            <p className="text-green-700 leading-relaxed">
              لأي استفسارات حول سياسة الخصوصية، يرجى التواصل معنا عبر: info@alghamdi-finance.com
            </p>
          </div>
        </div>
      </section>
    </Layout>
  );
}
