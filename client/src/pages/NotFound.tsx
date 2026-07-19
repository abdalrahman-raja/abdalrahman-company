import { Link } from "wouter";
import Layout from "@/components/Layout";

export default function NotFound() {
  return (
    <Layout>
      <section className="min-h-screen flex items-center justify-center brand-gradient">
        <div className="container text-center">
          <div className="text-8xl font-black text-amber-400 mb-6" style={{ fontFamily: "'Cairo', sans-serif" }}>
            404
          </div>
          <h1 className="text-3xl font-bold text-white mb-4" style={{ fontFamily: "'Cairo', sans-serif" }}>
            الصفحة غير موجودة
          </h1>
          <p className="text-green-200 mb-8" style={{ fontFamily: "'Tajawal', sans-serif" }}>
            عذراً، الصفحة التي تبحث عنها غير موجودة أو تم نقلها
          </p>
          <Link href="/" className="btn-gold inline-flex items-center gap-2">
            العودة للرئيسية
          </Link>
        </div>
      </section>
    </Layout>
  );
}
