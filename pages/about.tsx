import { useEffect, useRef, useState } from "react";
import Layout from "@/components/Layout";
import PageHero from "@/components/PageHero";
import { motion, useInView } from "motion/react";
import { useAppStore } from "@/store";
import { translations } from "@/lib/translations";
import { FiAward, FiEye, FiGlobe, FiHeart, FiTarget } from "react-icons/fi";

function CountUp({ target, suffix = "" }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const step = Math.ceil(target / (1800 / 16));
    const timer = setInterval(() => {
      start = Math.min(start + step, target);
      setCount(start);
      if (start >= target) clearInterval(timer);
    }, 16);
    return () => clearInterval(timer);
  }, [inView, target]);
  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

const About = () => {
  const { language } = useAppStore();
  const t = translations[language];
  const page = t.aboutPage;
  const isEn = language === "en";

  const stats = [
    { number: 25, label: isEn ? "Years Experience" : "سنوات خبرة", suffix: "+" },
    { number: 500, label: isEn ? "Botanical Grades" : "درجات ومنتجات نباتية", suffix: "+" },
    { number: 50, label: isEn ? "Global Markets" : "أسواق عالمية", suffix: "+" },
    { number: 100, label: isEn ? "Client Satisfaction" : "رضا العملاء", suffix: "%" },
  ];

  const pillars = [
    {
      icon: FiTarget,
      title: t.about.mission,
      desc: page.missionDescription,
    },
    {
      icon: FiEye,
      title: t.about.vision,
      desc: page.visionDescription,
    },
    {
      icon: FiHeart,
      title: page.valuesTitle,
      desc: page.valuesDescription,
    },
  ];

  return (
    <Layout title={t.about.title}>
      <PageHero
        badge={page.heroBadge}
        title={t.about.title}
        subtitle={
          isEn
            ? "Pioneering the export of premium Egyptian botanical ingredients with an unwavering commitment to quality and purity."
            : "ريادة في تصدير المكونات النباتية الفاخرة مع التزام راسخ بالجودة والنقاء."
        }
        breadcrumbs={[
          { label: t.nav.home, href: "/" },
          { label: t.nav.about },
        ]}
      />

      {/* ── Our Story Split ───────────────────────────────── */}
      <section className={`py-16 lg:py-24 bg-[#F7F5EE] dark:bg-[#08120C] ${isEn ? "" : "rtl"}`}>
        <div className="max-w-[1280px] mx-auto px-5 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            <div className="lg:col-span-5 relative">
              <div className="botanical-card rounded-[32px] p-3">
                <div className="rounded-[24px] overflow-hidden aspect-[4/4.6] bg-[#FAF8F2] dark:bg-[#122318] relative">
                  <img
                    src="/images/lab.jpg"
                    alt="Falcon Herbs Quality"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0F381E]/60 via-transparent to-transparent" />
                </div>
              </div>

              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                className="hidden sm:flex absolute -bottom-5 -end-4 z-20 rounded-2xl bg-[#0F381E] dark:bg-[#122B1B] text-white p-5 shadow-2xl border border-[#84CC5C]/30 items-center gap-4 max-w-[260px]"
              >
                <div className="w-11 h-11 rounded-xl bg-[#84CC5C]/20 text-[#84CC5C] flex items-center justify-center shrink-0">
                  <FiGlobe className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-bold text-sm !text-white">
                    {isEn ? "Global Export Leader" : "ريادة عالمية"}
                  </div>
                  <div className="text-[11px] text-white/75 mt-0.5">
                    {isEn ? "Trusted across 50+ ports." : "شريك موثوق في 50+ دولة."}
                  </div>
                </div>
              </motion.div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <span className="text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#5C8D2E] dark:text-[#84CC5C] block">
                {page.storyBadge}
              </span>
              <h2 className="font-serif-editorial text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0F381E] dark:text-white leading-tight">
                {isEn ? "Rooted in Quality, Growing Globally." : "جذور في الجودة، ونمو عالمي."}
              </h2>
              <div className="botanical-card rounded-[28px] p-6 sm:p-8 space-y-4">
                <p className="text-sm sm:text-base text-[#526458] dark:text-[#A9BCB0] leading-relaxed">
                  {page.storyDescriptionOne}
                </p>
                <p className="text-sm sm:text-base text-[#526458] dark:text-[#A9BCB0] leading-relaxed">
                  {page.storyDescriptionTwo}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Stats Band ────────────────────────────────────── */}
      <section className={`py-14 bg-[#F1EFE3] dark:bg-[#0B1710] border-y border-[#0F381E]/10 dark:border-white/10 ${isEn ? "" : "rtl"}`}>
        <div className="max-w-[1280px] mx-auto px-5 lg:px-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {stats.map((stat, i) => (
              <div
                key={i}
                className="botanical-card rounded-[26px] p-6 sm:p-8 text-center hover:-translate-y-1 transition-transform"
              >
                <div className="font-serif-editorial text-3xl sm:text-5xl font-extrabold text-[#5C8D2E] dark:text-[#84CC5C] mb-2">
                  <CountUp target={stat.number} suffix={stat.suffix} />
                </div>
                <div className="text-[11px] font-extrabold text-[#0F381E] dark:text-white uppercase tracking-widest">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Mission, Vision & Values ──────────────────────── */}
      <section className={`py-16 lg:py-24 bg-[#F7F5EE] dark:bg-[#08120C] ${isEn ? "" : "rtl"}`}>
        <div className="max-w-[1280px] mx-auto px-5 lg:px-10">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#5C8D2E] dark:text-[#84CC5C] block mb-2">
              {page.philosophyBadge}
            </span>
            <h2 className="font-serif-editorial text-3xl sm:text-4xl font-extrabold text-[#0F381E] dark:text-white">
              {page.philosophyTitle}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {pillars.map((pillar, i) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={i}
                  className="botanical-card rounded-[28px] p-7 sm:p-8 hover:-translate-y-1.5 transition-all group"
                >
                  <div className="w-14 h-14 rounded-2xl bg-[#0F381E]/10 dark:bg-[#84CC5C]/15 text-[#0F381E] dark:text-[#84CC5C] flex items-center justify-center mb-6 group-hover:bg-[#0F381E] dark:group-hover:bg-[#84CC5C] group-hover:text-white dark:group-hover:text-[#06160B] transition-colors">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-serif-editorial text-2xl font-bold text-[#0F2918] dark:text-white mb-3">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-[#526458] dark:text-[#A9BCB0] leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Why Choose Us ─────────────────────────────────── */}
      <section className={`py-16 lg:py-24 pb-28 bg-[#F1EFE3] dark:bg-[#0B1710] border-t border-[#0F381E]/10 dark:border-white/10 ${isEn ? "" : "rtl"}`}>
        <div className="max-w-[1280px] mx-auto px-5 lg:px-10">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#5C8D2E] dark:text-[#84CC5C] block mb-2">
              {isEn ? "Excellence Guaranteed" : "التميز مضمون"}
            </span>
            <h2 className="font-serif-editorial text-3xl sm:text-4xl font-extrabold text-[#0F381E] dark:text-white mb-4">
              {page.whyChooseUsTitle}
            </h2>
            <p className="text-sm sm:text-base text-[#526458] dark:text-[#A9BCB0] leading-relaxed">
              {page.whyChooseUsIntro}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {page.whyChooseUsSections.map((section: any, i: number) => (
              <div
                key={i}
                className="botanical-card rounded-[28px] p-6 sm:p-8 flex flex-col sm:flex-row gap-5"
              >
                <div className="w-12 h-12 shrink-0 rounded-2xl bg-[#0F381E] dark:bg-[#84CC5C] text-white dark:text-[#06160B] flex items-center justify-center font-serif-editorial font-extrabold text-lg">
                  0{i + 1}
                </div>
                <div className="flex-1">
                  <h3 className="font-serif-editorial text-xl font-bold text-[#0F2918] dark:text-white mb-2">
                    {section.title}
                  </h3>
                  <p className="text-sm text-[#526458] dark:text-[#A9BCB0] leading-relaxed">
                    {section.body}
                  </p>
                  {i === 1 && (
                    <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {page.certifications.map((cert: string, j: number) => (
                        <div
                          key={j}
                          className="flex items-center gap-2 text-xs font-bold text-[#0F381E] dark:text-[#84CC5C]"
                        >
                          <FiAward className="w-4 h-4 shrink-0" />
                          <span className="truncate">{cert}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default About;
