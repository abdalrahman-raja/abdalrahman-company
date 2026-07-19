/**
 * Blog Page - صفحة المدونة
 */
import { useState, useEffect, useRef } from "react";
import { Link } from "wouter";
import { ArrowLeft, Search, Calendar, Tag } from "lucide-react";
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

const categories = ["الكل", "ثقافة مالية", "إدارة المال", "أخبار التمويل", "نصائح وإرشادات"];

const posts = [
  {
    id: 1,
    title: "كيف تختار الحل التمويلي المناسب لك؟",
    category: "ثقافة مالية",
    date: "15 يناير 2025",
    readTime: "5 دقائق",
    excerpt: "دليل شامل لمساعدتك في اتخاذ قرار تمويلي صحيح يناسب احتياجاتك وقدراتك المالية. تعرف على أهم العوامل التي يجب مراعاتها عند اختيار التمويل.",
    image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&q=80",
    featured: true,
  },
  {
    id: 2,
    title: "نصائح ذهبية لإدارة ميزانيتك الشهرية",
    category: "إدارة المال",
    date: "10 يناير 2025",
    readTime: "7 دقائق",
    excerpt: "تعرف على أفضل الطرق لإدارة ميزانيتك الشهرية وتحقيق أهدافك المالية بكفاءة. نصائح عملية من خبراء الغامدي للحلول التمويلية.",
    image: "https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=800&q=80",
    featured: false,
  },
  {
    id: 3,
    title: "آخر تحديثات سوق التمويل في السعودية",
    category: "أخبار التمويل",
    date: "5 يناير 2025",
    readTime: "4 دقائق",
    excerpt: "تابع أحدث التطورات في سوق التمويل السعودي وما تعنيه بالنسبة لك. تحليل شامل لأبرز التغييرات والفرص المتاحة.",
    image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&q=80",
    featured: false,
  },
  {
    id: 4,
    title: "فهم الفرق بين التمويل الشخصي وتمويل المتقاعدين",
    category: "ثقافة مالية",
    date: "28 ديسمبر 2024",
    readTime: "6 دقائق",
    excerpt: "شرح مفصل للفروقات الجوهرية بين أنواع التمويل المختلفة وكيفية اختيار الأنسب لوضعك.",
    image: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=800&q=80",
    featured: false,
  },
  {
    id: 5,
    title: "كيف تحسن تصنيفك الائتماني؟",
    category: "نصائح وإرشادات",
    date: "20 ديسمبر 2024",
    readTime: "8 دقائق",
    excerpt: "خطوات عملية لتحسين تصنيفك الائتماني وزيادة فرصك في الحصول على تمويل بشروط أفضل.",
    image: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=800&q=80",
    featured: false,
  },
  {
    id: 6,
    title: "دليل المتقاعد للحصول على التمويل",
    category: "نصائح وإرشادات",
    date: "15 ديسمبر 2024",
    readTime: "5 دقائق",
    excerpt: "كل ما يحتاج المتقاعد معرفته عن خيارات التمويل المتاحة والشروط الخاصة بهذه الفئة.",
    image: "https://images.unsplash.com/photo-1434626881859-194d67b2b86f?w=800&q=80",
    featured: false,
  },
];

export default function Blog() {
  const [activeCategory, setActiveCategory] = useState("الكل");
  const [searchQuery, setSearchQuery] = useState("");
  const blogRef = useInView();

  const filtered = posts.filter((p) => {
    const matchCat = activeCategory === "الكل" || p.category === activeCategory;
    const matchSearch = p.title.includes(searchQuery) || p.excerpt.includes(searchQuery);
    return matchCat && matchSearch;
  });

  const featured = posts.find((p) => p.featured);
  const rest = filtered.filter((p) => !p.featured || activeCategory !== "الكل" || searchQuery);

  return (
    <Layout>
      <section className="pt-32 pb-20 brand-gradient relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img src="/manus-storage/blog-finance_e76f0610.jpg" alt="" className="w-full h-full object-cover" />
        </div>
        <div className="container relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl font-black text-white mb-6" style={{ fontFamily: "'Cairo', sans-serif" }}>
            المدونة المالية
          </h1>
          <p className="text-green-200 text-lg max-w-3xl mx-auto leading-relaxed" style={{ fontFamily: "'Tajawal', sans-serif" }}>
            مقالات ونصائح مالية من خبراء الغامدي للحلول التمويلية
          </p>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div ref={blogRef.ref} className="container">
          {/* Search & Filter */}
          <div className={`flex flex-col md:flex-row gap-4 mb-12 transition-all duration-700 ${blogRef.inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
            <div className="relative flex-1">
              <Search size={18} className="absolute right-4 top-1/2 -translate-y-1/2 text-green-400" />
              <input
                type="text"
                placeholder="ابحث في المقالات..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pr-12 pl-4 py-3 rounded-xl border border-green-200 bg-white text-green-900 placeholder-green-400 focus:outline-none focus:ring-2 focus:ring-green-300"
                style={{ fontFamily: "'Tajawal', sans-serif" }}
              />
            </div>
            <div className="flex gap-2 flex-wrap">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                    activeCategory === cat
                      ? "bg-green-900 text-white"
                      : "bg-white text-green-700 border border-green-200 hover:border-green-400"
                  }`}
                  style={{ fontFamily: "'Cairo', sans-serif" }}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Featured Post */}
          {featured && activeCategory === "الكل" && !searchQuery && (
            <div className={`mb-12 transition-all duration-700 delay-100 ${blogRef.inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
              <div className="bg-white rounded-3xl overflow-hidden border border-green-100 shadow-lg card-hover">
                <div className="grid grid-cols-1 lg:grid-cols-2">
                  <div className="relative h-64 lg:h-auto">
                    <img src={featured.image} alt={featured.title} className="w-full h-full object-cover" />
                    <div className="absolute top-4 right-4">
                      <span className="bg-amber-500 text-white text-xs px-3 py-1 rounded-full font-medium" style={{ fontFamily: "'Cairo', sans-serif" }}>
                        مقال مميز
                      </span>
                    </div>
                  </div>
                  <div className="p-8 lg:p-12 flex flex-col justify-center">
                    <div className="flex items-center gap-3 mb-4">
                      <span className="bg-green-100 text-green-700 text-xs px-3 py-1 rounded-full" style={{ fontFamily: "'Cairo', sans-serif" }}>{featured.category}</span>
                      <span className="text-green-400 text-xs flex items-center gap-1" style={{ fontFamily: "'Tajawal', sans-serif" }}>
                        <Calendar size={12} />
                        {featured.date}
                      </span>
                    </div>
                    <h2 className="font-bold text-green-900 text-2xl mb-4" style={{ fontFamily: "'Cairo', sans-serif" }}>
                      {featured.title}
                    </h2>
                    <p className="text-green-600 leading-relaxed mb-6" style={{ fontFamily: "'Tajawal', sans-serif" }}>
                      {featured.excerpt}
                    </p>
                    <div className="flex items-center gap-1 text-amber-600 font-medium">
                      <span style={{ fontFamily: "'Cairo', sans-serif" }}>اقرأ المقال كاملاً</span>
                      <ArrowLeft size={16} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Posts Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {rest.map((post, i) => (
              <article
                key={post.id}
                className={`group bg-white rounded-2xl overflow-hidden border border-green-100 card-hover shadow-sm transition-all duration-700 ${
                  blogRef.inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                <div className="relative overflow-hidden h-48">
                  <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute top-4 right-4">
                    <span className="bg-amber-500 text-white text-xs px-3 py-1 rounded-full font-medium" style={{ fontFamily: "'Cairo', sans-serif" }}>
                      {post.category}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-3 text-xs text-green-400">
                    <span className="flex items-center gap-1" style={{ fontFamily: "'Tajawal', sans-serif" }}>
                      <Calendar size={12} />
                      {post.date}
                    </span>
                    <span style={{ fontFamily: "'Tajawal', sans-serif" }}>• {post.readTime} للقراءة</span>
                  </div>
                  <h3 className="font-bold text-green-900 text-lg mb-3 group-hover:text-amber-600 transition-colors" style={{ fontFamily: "'Cairo', sans-serif" }}>
                    {post.title}
                  </h3>
                  <p className="text-green-600 text-sm leading-relaxed mb-4" style={{ fontFamily: "'Tajawal', sans-serif" }}>
                    {post.excerpt.substring(0, 100)}...
                  </p>
                  <div className="flex items-center gap-1 text-amber-600 text-sm font-medium">
                    <span style={{ fontFamily: "'Cairo', sans-serif" }}>اقرأ المزيد</span>
                    <ArrowLeft size={14} />
                  </div>
                </div>
              </article>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-16">
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="text-xl font-bold text-green-900 mb-2" style={{ fontFamily: "'Cairo', sans-serif" }}>لا توجد نتائج</h3>
              <p className="text-green-600" style={{ fontFamily: "'Tajawal', sans-serif" }}>جرب البحث بكلمات مختلفة أو اختر تصنيفاً آخر</p>
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
}
