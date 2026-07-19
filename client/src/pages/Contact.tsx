/**
 * Contact Page - صفحة التواصل
 */
import { useState, useEffect, useRef } from "react";
import { Phone, Mail, MapPin, MessageCircle, Send, CheckCircle } from "lucide-react";
import Layout from "@/components/Layout";
import { MapView } from "@/components/Map";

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

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    service: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const formRef = useInView();
  const mapRef = useInView();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1500));
    setLoading(false);
    setSubmitted(true);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <Layout>
      <section className="pt-32 pb-20 brand-gradient relative overflow-hidden">
        <div className="container relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl font-black text-white mb-6" style={{ fontFamily: "'Cairo', sans-serif" }}>
            تواصل معنا
          </h1>
          <p className="text-green-200 text-lg max-w-3xl mx-auto leading-relaxed" style={{ fontFamily: "'Tajawal', sans-serif" }}>
            نحن هنا لمساعدتك. تواصل معنا بأي طريقة تناسبك
          </p>
        </div>
      </section>

      {/* Contact Cards */}
      <section className="py-16 bg-white">
        <div className="container">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Phone,
                title: "اتصل بنا",
                value: "+966 50 790 8610",
                href: "tel:+966507908610",
                color: "bg-green-50 text-green-700",
                iconColor: "text-green-700",
                label: "اتصل الآن",
              },
              {
                icon: MessageCircle,
                title: "واتساب",
                value: "+966 50 790 8610",
                href: "https://wa.me/966507908610",
                color: "bg-emerald-50 text-emerald-700",
                iconColor: "text-emerald-600",
                label: "راسلنا",
              },
              {
                icon: Mail,
                title: "البريد الإلكتروني",
                value: "info@alghamdi-finance.com",
                href: "mailto:info@alghamdi-finance.com",
                color: "bg-amber-50 text-amber-700",
                iconColor: "text-amber-600",
                label: "راسلنا",
              },
              {
                icon: MapPin,
                title: "العنوان",
                value: "مكة المكرمة – الشرائع – مخطط 1",
                href: "#map",
                color: "bg-blue-50 text-blue-700",
                iconColor: "text-blue-600",
                label: "عرض الخريطة",
              },
            ].map((item) => (
              <a
                key={item.title}
                href={item.href}
                className={`group p-6 rounded-2xl border border-gray-100 card-hover shadow-sm bg-white text-center block`}
              >
                <div className={`w-14 h-14 rounded-xl ${item.color} flex items-center justify-center mx-auto mb-4`}>
                  <item.icon size={24} className={item.iconColor} />
                </div>
                <h3 className="font-bold text-green-900 text-base mb-2" style={{ fontFamily: "'Cairo', sans-serif" }}>
                  {item.title}
                </h3>
                <p className="text-green-600 text-sm mb-3" style={{ fontFamily: "'Tajawal', sans-serif" }}>
                  {item.value}
                </p>
                <span className="text-amber-600 text-sm font-medium" style={{ fontFamily: "'Cairo', sans-serif" }}>
                  {item.label} ←
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Form + Map */}
      <section className="py-16 bg-gray-50">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Form */}
            <div ref={formRef.ref}>
              <div className={`transition-all duration-700 ${formRef.inView ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"}`}>
                <h2 className="section-title mb-2" style={{ fontFamily: "'Cairo', sans-serif" }}>
                  نموذج الاستشارة
                </h2>
                <div className="gold-divider mb-6" style={{ margin: "0.5rem 0 1.5rem 0" }} />
                <p className="text-green-600 mb-8" style={{ fontFamily: "'Tajawal', sans-serif" }}>
                  أرسل لنا طلبك وسيتواصل معك أحد مستشارينا في أقرب وقت
                </p>

                {submitted ? (
                  <div className="bg-green-50 border border-green-200 rounded-2xl p-8 text-center">
                    <CheckCircle size={48} className="text-green-600 mx-auto mb-4" />
                    <h3 className="font-bold text-green-900 text-xl mb-2" style={{ fontFamily: "'Cairo', sans-serif" }}>
                      تم إرسال طلبك بنجاح!
                    </h3>
                    <p className="text-green-600" style={{ fontFamily: "'Tajawal', sans-serif" }}>
                      سيتواصل معك أحد مستشارينا خلال 24 ساعة
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-green-800 text-sm font-medium mb-2" style={{ fontFamily: "'Cairo', sans-serif" }}>
                          الاسم الكامل *
                        </label>
                        <input
                          type="text"
                          name="name"
                          required
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="أدخل اسمك الكامل"
                          className="w-full px-4 py-3 rounded-xl border border-green-200 bg-white text-green-900 placeholder-green-300 focus:outline-none focus:ring-2 focus:ring-green-300 transition-all"
                          style={{ fontFamily: "'Tajawal', sans-serif" }}
                        />
                      </div>
                      <div>
                        <label className="block text-green-800 text-sm font-medium mb-2" style={{ fontFamily: "'Cairo', sans-serif" }}>
                          رقم الجوال *
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          required
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="05xxxxxxxx"
                          className="w-full px-4 py-3 rounded-xl border border-green-200 bg-white text-green-900 placeholder-green-300 focus:outline-none focus:ring-2 focus:ring-green-300 transition-all"
                          style={{ fontFamily: "'Tajawal', sans-serif" }}
                          dir="ltr"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-green-800 text-sm font-medium mb-2" style={{ fontFamily: "'Cairo', sans-serif" }}>
                        البريد الإلكتروني
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="example@email.com"
                        className="w-full px-4 py-3 rounded-xl border border-green-200 bg-white text-green-900 placeholder-green-300 focus:outline-none focus:ring-2 focus:ring-green-300 transition-all"
                        style={{ fontFamily: "'Tajawal', sans-serif" }}
                        dir="ltr"
                      />
                    </div>
                    <div>
                      <label className="block text-green-800 text-sm font-medium mb-2" style={{ fontFamily: "'Cairo', sans-serif" }}>
                        نوع الخدمة المطلوبة *
                      </label>
                      <select
                        name="service"
                        required
                        value={formData.service}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl border border-green-200 bg-white text-green-900 focus:outline-none focus:ring-2 focus:ring-green-300 transition-all"
                        style={{ fontFamily: "'Tajawal', sans-serif" }}
                      >
                        <option value="" disabled>اختر نوع الخدمة</option>
                        <option value="consultation">استشارة تمويلية</option>
                        <option value="personal">تمويل شخصي</option>
                        <option value="retired">تمويل متقاعدين</option>
                        <option value="government">تمويل قطاع حكومي</option>
                        <option value="private">تمويل قطاع خاص</option>
                        <option value="compare">مقارنة العروض</option>
                        <option value="other">أخرى</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-green-800 text-sm font-medium mb-2" style={{ fontFamily: "'Cairo', sans-serif" }}>
                        تفاصيل الطلب
                      </label>
                      <textarea
                        name="message"
                        rows={4}
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="اكتب تفاصيل طلبك أو استفسارك هنا..."
                        className="w-full px-4 py-3 rounded-xl border border-green-200 bg-white text-green-900 placeholder-green-300 focus:outline-none focus:ring-2 focus:ring-green-300 transition-all resize-none"
                        style={{ fontFamily: "'Tajawal', sans-serif" }}
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full btn-primary flex items-center justify-center gap-2 disabled:opacity-70"
                    >
                      {loading ? (
                        <>
                          <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          جاري الإرسال...
                        </>
                      ) : (
                        <>
                          <Send size={18} />
                          إرسال الطلب
                        </>
                      )}
                    </button>
                    <p className="text-green-400 text-xs text-center" style={{ fontFamily: "'Tajawal', sans-serif" }}>
                      بإرسال هذا النموذج، أنت توافق على سياسة الخصوصية وشروط الاستخدام
                    </p>
                  </form>
                )}
              </div>
            </div>

            {/* Map */}
            <div ref={mapRef.ref}>
              <div className={`transition-all duration-700 delay-200 ${mapRef.inView ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"}`}>
                <h2 className="section-title mb-2" style={{ fontFamily: "'Cairo', sans-serif" }}>
                  موقعنا
                </h2>
                <div className="gold-divider mb-6" style={{ margin: "0.5rem 0 1.5rem 0" }} />
                <p className="text-green-600 mb-6" style={{ fontFamily: "'Tajawal', sans-serif" }}>
                  مكة المكرمة – حي الشرائع – مخطط رقم 1
                </p>
                <div className="rounded-2xl overflow-hidden shadow-lg border border-green-100 h-80">
                  <MapView
                    onMapReady={(map) => {
                      const mecca = { lat: 21.4225, lng: 39.8262 };
                      map.setCenter(mecca);
                      map.setZoom(13);
                      new google.maps.Marker({
                        position: mecca,
                        map,
                        title: "عبد الرحمن الغامدي للحلول التمويلية",
                      });
                    }}
                  />
                </div>
                <div className="mt-4 p-4 bg-green-50 rounded-xl border border-green-100">
                  <div className="flex items-start gap-3">
                    <MapPin size={20} className="text-green-700 flex-shrink-0 mt-0.5" />
                    <div>
                      <div className="font-semibold text-green-900 text-sm mb-1" style={{ fontFamily: "'Cairo', sans-serif" }}>
                        عنوان المكتب
                      </div>
                      <div className="text-green-600 text-sm" style={{ fontFamily: "'Tajawal', sans-serif" }}>
                        مكة المكرمة – حي الشرائع – مخطط رقم 1
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
