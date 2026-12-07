import Layout from "@/components/Layout";
import PageHero from "@/components/PageHero";
import { motion } from "motion/react";
import { useAppStore } from "@/store";
import { translations } from "@/lib/translations";
import { FiCheckCircle, FiFileText, FiGlobe, FiPackage, FiShield, FiTruck } from "react-icons/fi";

const Export = () => {
  const { language } = useAppStore();
  const t = translations[language];
  const isEn = language === "en";

  const page = {
    heroBadge: isEn ? "Global Export Services" : "خدمات التصدير العالمية",
    title: isEn ? "Export & Logistics" : "التصدير والخدمات اللوجستية",
    heroDescription: isEn
      ? "Seamless global delivery of premium botanical ingredients, supported by rigorous quality control and comprehensive documentation."
      : "توصيل عالمي سلس للمكونات النباتية الفاخرة، مدعوم بمراقبة جودة صارمة وتوثيق شامل.",
    processTitle: isEn ? "Our Export Process" : "عملية التصدير لدينا",
    capabilitiesBadge: isEn ? "Global Reach" : "الوصول العالمي",
    capabilitiesTitle: isEn ? "Export Capabilities" : "قدرات التصدير",
    capabilitiesList: isEn
      ? [
          "FCL and LCL container shipping options",
          "Direct air courier for urgent orders & 48h samples",
          "Full customs clearance & port coordination",
          "ISO 17025 COA, EUR.1 & phytosanitary certificates",
        ]
      : [
          "خيارات شحن حاويات FCL و LCL",
          "شحن جوي للطلبات العاجلة وإرسال العينات خلال 48 ساعة",
          "دعم التخليص الجمركي والتنسيق في الموانئ",
          "شهادات تحليل مخبرية ومستندات المنشأ والحجر الزراعي",
        ],
  };

  const steps = [
    {
      icon: FiGlobe,
      title: isEn ? "Global Sourcing" : "مصادر زراعية موثوقة",
      desc: isEn
        ? "We cultivate and source the finest botanicals directly from audited Nile Delta farms."
        : "نزرع ونستورد أفضل النباتات الطبية مباشرة من مزارع وادي النيل المعتمدة.",
    },
    {
      icon: FiShield,
      title: isEn ? "Quality Assurance" : "ضمان الجودة والمختبرات",
      desc: isEn
        ? "Rigorous steam sterilization and lab COA testing ensure full EU/USDA compliance."
        : "التعقيم بالبخار والفحوص المخبرية الدقيقة لضمان الامتثال للمعايير الأوروبية والأمريكية.",
    },
    {
      icon: FiPackage,
      title: isEn ? "Custom Packaging" : "تعبئة وتغليف مخصص",
      desc: isEn
        ? "From private-label retail packs to multi-wall kraft bulk sacks, packed to your specs."
        : "من عبوات التجزئة الخاصة إلى أكياس الكرافت وحاويات الجملة حسب مواصفاتك.",
    },
    {
      icon: FiFileText,
      title: isEn ? "Export Documentation" : "التوثيق والشهادات",
      desc: isEn
        ? "Complete phytosanitary, EUR.1, COO, and microbiological assay sheets for smooth clearance."
        : "إعداد كافة مستندات الحجر الزراعي والمنشأ والتحاليل الميكروبية لتسهيل التخليص الجمركي.",
    },
    {
      icon: FiTruck,
      title: isEn ? "Sea & Air Freight" : "الشحن البحري والجوي",
      desc: isEn
        ? "Fast, temperature-monitored global freight under FOB, CIF, and CFR Incoterms."
        : "شحن عالمي سريع ومراقب وفق شروط التجارة الدولية FOB و CIF و CFR.",
    },
    {
      icon: FiCheckCircle,
      title: isEn ? "Verified Delivery" : "التسليم والمتابعة",
      desc: isEn
        ? "On-time port arrival backed by retention sample tracking and post-shipment support."
        : "وصول في الموعد المحدد مع تتبع عينات مرجعية ومتابعة شاملة ما بعد التسليم.",
    },
  ];

  return (
    <Layout title={t.nav.export}>
      <PageHero
        badge={page.heroBadge}
        title={page.title}
        subtitle={page.heroDescription}
        breadcrumbs={[
          { label: t.nav.home, href: "/" },
          { label: t.nav.export },
        ]}
      />

      {/* Export Process */}
      <section className={`py-16 lg:py-24 bg-[#F7F5EE] dark:bg-[#08120C] ${isEn ? "" : "rtl"}`}>
        <div className="max-w-[1280px] mx-auto px-5 lg:px-10">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#5C8D2E] dark:text-[#84CC5C] block mb-2">
              {isEn ? "How It Works" : "كيف نعمل"}
            </span>
            <h2 className="font-serif-editorial text-3xl sm:text-4xl font-extrabold text-[#0F381E] dark:text-white">
              {page.processTitle}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {steps.map((step, i) => {
              const Icon = step.icon;
              return (
                <div
                  key={i}
                  className="botanical-card group rounded-[28px] p-7 sm:p-8 hover:-translate-y-1.5 transition-all relative overflow-hidden"
                >
                  <span className="absolute top-3 end-5 font-serif-editorial text-6xl font-extrabold text-[#0F381E]/5 dark:text-[#84CC5C]/10 pointer-events-none">
                    0{i + 1}
                  </span>
                  <div className="w-12 h-12 rounded-2xl bg-[#0F381E]/10 dark:bg-[#84CC5C]/15 text-[#0F381E] dark:text-[#84CC5C] flex items-center justify-center mb-5 group-hover:bg-[#0F381E] dark:group-hover:bg-[#84CC5C] group-hover:text-white dark:group-hover:text-[#06160B] transition-colors">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-serif-editorial text-xl font-bold text-[#0F2918] dark:text-white mb-2">
                    {step.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#526458] dark:text-[#A9BCB0] leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Capabilities Split */}
      <section className={`py-16 lg:py-24 pb-28 bg-[#F1EFE3] dark:bg-[#0B1710] border-t border-[#0F381E]/10 dark:border-white/10 ${isEn ? "" : "rtl"}`}>
        <div className="max-w-[1280px] mx-auto px-5 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6 relative">
              <div className="botanical-card rounded-[32px] p-3">
                <div className="rounded-[24px] overflow-hidden aspect-[4/3] bg-[#FAF8F2] dark:bg-[#122318]">
                  <img
                    src="/images/export/export4.jpeg"
                    alt="Falcon Herbs Export Packaging"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="hidden sm:block absolute -bottom-5 -end-4 z-20 rounded-2xl bg-[#0F381E] dark:bg-[#122B1B] text-white px-6 py-4 shadow-2xl border border-[#84CC5C]/30"
              >
                <div className="font-serif-editorial text-3xl font-extrabold text-[#84CC5C]">
                  50+
                </div>
                <div className="text-[11px] font-bold uppercase tracking-widest !text-white">
                  {isEn ? "Countries Served" : "دولة حول العالم"}
                </div>
              </motion.div>
            </div>

            <div className="lg:col-span-6 space-y-5">
              <span className="text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#5C8D2E] dark:text-[#84CC5C] block">
                {page.capabilitiesBadge}
              </span>
              <h2 className="font-serif-editorial text-3xl sm:text-4xl font-extrabold text-[#0F381E] dark:text-white leading-tight">
                {page.capabilitiesTitle}
              </h2>

              <div className="space-y-3.5">
                {page.capabilitiesList.map((item: string, idx: number) => (
                  <div
                    key={idx}
                    className="botanical-card rounded-2xl p-4 sm:p-5 flex items-center gap-4"
                  >
                    <FiCheckCircle className="w-5 h-5 text-[#5C8D2E] dark:text-[#84CC5C] shrink-0" />
                    <p className="text-sm sm:text-base text-[#0F2918] dark:text-[#EEF5F0] font-medium">
                      {item}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Export;
