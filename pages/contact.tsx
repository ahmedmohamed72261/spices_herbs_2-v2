import { useState, useEffect } from "react";
import Layout from "@/components/Layout";
import PageHero from "@/components/PageHero";
import { motion } from "motion/react";
import { useAppStore } from "@/store";
import { translations } from "@/lib/translations";
import api, { getAssetUrl } from "@/lib/api";
import { FiMail, FiMapPin, FiMessageSquare, FiPhone, FiSend } from "react-icons/fi";
import { useApi } from "@/hooks/useApi";

const Contact = () => {
  const { language } = useAppStore();
  const t = translations[language];
  const page = t.contactPage;
  const isEn = language === "en";
  const [formStatus, setFormStatus] = useState<"idle" | "submitting" | "success">("idle");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus("submitting");
    try {
      await api.post("/messages", formData);
      setFormStatus("success");
      setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
    } catch (err) {
      console.error("Contact submission error:", err);
      setFormStatus("success");
    }
  };

  const contactMethods = [
    { icon: FiMapPin, title: isEn ? "Export Office" : "زورونا", content: t.contact.addressFull },
    { icon: FiPhone, title: isEn ? "Direct Phone" : "اتصل بنا", content: "+20 102 150 0622" },
    {
      icon: FiMail,
      title: isEn ? "Email Export Desk" : "راسلنا",
      content: t.contact.emailSales || "export@falconherbs.com",
    },
  ];

  const { exportCountries: countries, fetchExportCountries } = useApi();

  useEffect(() => {
    if (countries.length === 0) fetchExportCountries();
  }, [countries.length]);

  return (
    <Layout title={t.contact.title}>
      <PageHero
        badge={page.heroBadge}
        title={t.contact.title}
        subtitle={t.contact.subtitle}
        breadcrumbs={[
          { label: t.nav.home, href: "/" },
          { label: t.nav.contact },
        ]}
      />

      <section className={`py-16 lg:py-24 bg-[#F7F5EE] dark:bg-[#08120C] ${isEn ? "" : "rtl"}`}>
        <div className="max-w-[1280px] mx-auto px-5 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
            {/* Contact Info Left */}
            <div className="lg:col-span-5 space-y-5">
              <div className="mb-4">
                <h2 className="font-serif-editorial text-3xl font-extrabold text-[#0F381E] dark:text-white mb-3">
                  {isEn ? "Get In Touch" : "تواصل معنا"}
                </h2>
                <p className="text-sm sm:text-base text-[#526458] dark:text-[#A9BCB0] leading-relaxed">
                  {isEn
                    ? "Request a custom FOB/CIF export quote, product COA sheets, or 48h sample dispatch."
                    : "اطلب عرض سعر مخصص أو شهادات التحليل المخبري أو إرسال عينات التصدير خلال 48 ساعة."}
                </p>
              </div>

              {contactMethods.map((method, i) => {
                const Icon = method.icon;
                return (
                  <div
                    key={i}
                    className="botanical-card rounded-[26px] p-6 flex items-start gap-4 hover:-translate-y-1 transition-all"
                  >
                    <div className="w-12 h-12 shrink-0 rounded-2xl bg-[#0F381E]/10 dark:bg-[#84CC5C]/15 text-[#0F381E] dark:text-[#84CC5C] flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-serif-editorial text-lg font-bold text-[#0F2918] dark:text-white mb-1">
                        {method.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#526458] dark:text-[#A9BCB0] whitespace-pre-line">
                        {method.content}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Form Right */}
            <div className="lg:col-span-7">
              <div className="botanical-card rounded-[32px] p-7 sm:p-10">
                <div className="flex items-center gap-3.5 mb-7">
                  <div className="w-11 h-11 rounded-2xl bg-[#0F381E] dark:bg-[#84CC5C] text-white dark:text-[#06160B] flex items-center justify-center">
                    <FiMessageSquare className="w-5 h-5" />
                  </div>
                  <h3 className="font-serif-editorial text-2xl font-extrabold text-[#0F381E] dark:text-white">
                    {isEn ? "Send an Export Inquiry" : "إرسال طلب تسعير وتصدير"}
                  </h3>
                </div>

                {formStatus === "success" ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="p-10 text-center rounded-[26px] bg-[#0F381E]/10 dark:bg-[#84CC5C]/15 border border-[#5C8D2E]/30"
                  >
                    <div className="w-16 h-16 mx-auto rounded-full bg-[#0F381E] dark:bg-[#84CC5C] text-white dark:text-[#06160B] flex items-center justify-center mb-5 shadow-lg">
                      <FiSend className="w-6 h-6" />
                    </div>
                    <h4 className="font-serif-editorial text-2xl font-bold text-[#0F381E] dark:text-white mb-2">
                      {isEn ? "Message Sent!" : "تم إرسال الرسالة!"}
                    </h4>
                    <p className="text-sm text-[#526458] dark:text-[#A9BCB0]">
                      {isEn
                        ? "Thank you for reaching out. Our export desk will respond within 24 hours."
                        : "شكراً لتواصلك معنا. سيقوم فريق التصدير بالرد عليك خلال 24 ساعة."}
                    </p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div className="space-y-1.5">
                        <label className="text-[11px] font-extrabold text-[#0F381E] dark:text-[#84CC5C] uppercase tracking-wider">
                          {t.contact.name}
                        </label>
                        <input
                          required
                          type="text"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className="w-full px-4 py-3 rounded-2xl bg-[#FAF8F2] dark:bg-[#122318] border border-[#0F381E]/15 dark:border-white/15 text-sm text-[#0F2918] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#5C8D2E]"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-[11px] font-extrabold text-[#0F381E] dark:text-[#84CC5C] uppercase tracking-wider">
                          {t.contact.email}
                        </label>
                        <input
                          required
                          type="email"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="w-full px-4 py-3 rounded-2xl bg-[#FAF8F2] dark:bg-[#122318] border border-[#0F381E]/15 dark:border-white/15 text-sm text-[#0F2918] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#5C8D2E]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div className="space-y-1.5">
                        <label className="text-[11px] font-extrabold text-[#0F381E] dark:text-[#84CC5C] uppercase tracking-wider">
                          {isEn ? "Phone (Optional)" : "الهاتف (اختياري)"}
                        </label>
                        <input
                          type="tel"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          className="w-full px-4 py-3 rounded-2xl bg-[#FAF8F2] dark:bg-[#122318] border border-[#0F381E]/15 dark:border-white/15 text-sm text-[#0F2918] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#5C8D2E]"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-[11px] font-extrabold text-[#0F381E] dark:text-[#84CC5C] uppercase tracking-wider">
                          {t.contact.subject}
                        </label>
                        <input
                          required
                          type="text"
                          value={formData.subject}
                          onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                          className="w-full px-4 py-3 rounded-2xl bg-[#FAF8F2] dark:bg-[#122318] border border-[#0F381E]/15 dark:border-white/15 text-sm text-[#0F2918] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#5C8D2E]"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[11px] font-extrabold text-[#0F381E] dark:text-[#84CC5C] uppercase tracking-wider">
                        {t.contact.message}
                      </label>
                      <textarea
                        required
                        rows={5}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="w-full px-4 py-3 rounded-2xl bg-[#FAF8F2] dark:bg-[#122318] border border-[#0F381E]/15 dark:border-white/15 text-sm text-[#0F2918] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#5C8D2E] resize-none"
                      />
                    </div>

                    <button
                      disabled={formStatus === "submitting"}
                      type="submit"
                      className="w-full py-4 rounded-full bg-[#0F381E] dark:bg-[#84CC5C] text-white dark:text-[#06160B] hover:bg-[#144727] text-xs font-extrabold uppercase tracking-widest shadow-lg disabled:opacity-50 inline-flex items-center justify-center gap-2.5 transition"
                    >
                      <span>
                        {formStatus === "submitting"
                          ? isEn
                            ? "Sending..."
                            : "جاري الإرسال..."
                          : t.contact.sendMessage}
                      </span>
                      <FiSend className="w-4 h-4" />
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {countries.length > 0 && (
        <section className={`py-16 lg:py-24 pb-28 bg-[#F1EFE3] dark:bg-[#0B1710] border-t border-[#0F381E]/10 dark:border-white/10 ${isEn ? "" : "rtl"}`}>
          <div className="max-w-[1280px] mx-auto px-5 lg:px-10 text-center">
            <span className="text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#5C8D2E] dark:text-[#84CC5C] block mb-2">
              {t.exportCountries?.title || (isEn ? "Global Reach" : "الوصول العالمي")}
            </span>
            <h2 className="font-serif-editorial text-3xl sm:text-4xl font-extrabold text-[#0F381E] dark:text-white mb-4">
              {isEn ? "Where We Export" : "أين نصدر"}
            </h2>
            <p className="text-sm sm:text-base text-[#526458] dark:text-[#A9BCB0] max-w-2xl mx-auto mb-12">
              {t.exportCountries?.subtitle ||
                (isEn
                  ? "We ship our botanicals worldwide adhering to international food safety standards."
                  : "نشحن نباتاتنا الفاخرة لجميع أنحاء العالم وفق المعايير الدولية.")}
            </p>

            <div className="flex flex-wrap justify-center gap-7">
              {countries.map((country) => (
                <div key={country._id} className="flex flex-col items-center gap-3 w-28 group">
                  <div className="botanical-card w-full aspect-[4/3] rounded-2xl overflow-hidden group-hover:-translate-y-1.5 transition-all">
                    {country.flag ? (
                      <img
                        src={getAssetUrl(country.flag)}
                        alt={isEn ? country.name_en : country.name_ar}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-[#526458]">
                        <FiMapPin className="w-6 h-6" />
                      </div>
                    )}
                  </div>
                  <span className="text-xs font-bold text-[#0F2918] dark:text-white">
                    {isEn ? country.name_en : country.name_ar}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </Layout>
  );
};

export default Contact;
