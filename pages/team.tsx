import { useEffect } from "react";
import Layout from "@/components/Layout";
import PageHero from "@/components/PageHero";
import { useAppStore } from "@/store";
import { translations } from "@/lib/translations";
import { getAssetUrl } from "@/lib/api";
import { FiAward, FiLinkedin, FiMail, FiUsers } from "react-icons/fi";
import { useApi } from "@/hooks/useApi";

const fallbackTeam = [
  {
    id: "t1",
    name_en: "Dr. Tarek Mansour",
    name_ar: "د. طارق منصور",
    position_en: "Chief Agronomist",
    position_ar: "رئيس مهندسي الزراعة",
    bio_en: "Leading organic farm qualification and sustainable soil programs across Fayoum and Minya.",
    bio_ar: "يشرف على تأهيل المزارع العضوية وبرامج الاستدامة في الفيوم والمنيا.",
    image: "/images/team/team-1.jpg",
    email: "export@falconherbs.com",
  },
  {
    id: "t2",
    name_en: "Salma Ibrahim",
    name_ar: "سلمى إبراهيم",
    position_en: "Global Export Lead",
    position_ar: "رئيسة قطاع التصدير",
    bio_en: "Managing container contracts, international tenders, and buyer relations across 50+ markets.",
    bio_ar: "إدارة عقود التصدير والمناقصات الدولية وعلاقات المشترين في أكثر من 50 سوقاً.",
    image: "/images/team/team-2.jpg",
    email: "sales@falconherbs.com",
  },
  {
    id: "t3",
    name_en: "Karim Adel",
    name_ar: "كريم عادل",
    position_en: "ISO Quality Director",
    position_ar: "مدير الجودة والمختبرات",
    bio_en: "Directing ISO 17025 lab screening, microbial safety, and steam sterilization protocols.",
    bio_ar: "إدارة الفحوص المخبرية وسلامة الغذاء وبروتوكولات التعقيم بالبخار.",
    image: "/images/team/team-3.jpg",
    email: "quality@falconherbs.com",
  },
  {
    id: "t4",
    name_en: "Nadia El-Masry",
    name_ar: "نادية المصري",
    position_en: "Freight & Customs Head",
    position_ar: "مديرة الشحن والجمارك",
    bio_en: "Overseeing FOB/CIF ocean freight routing, EUR.1 origin docs, and 48h sample dispatch.",
    bio_ar: "الإشراف على الشحن البحري والجوي ومستندات المنشأ وإرسال العينات خلال 48 ساعة.",
    image: "/images/team/team-4.jpg",
    email: "logistics@falconherbs.com",
  },
];

const Team = () => {
  const { language } = useAppStore();
  const t = translations[language];
  const page = t.teamPage;
  const isEn = language === "en";

  const { teamMembers, loading: apiLoading, fetchTeamMembers } = useApi();
  const loading = apiLoading.teamMembers;

  useEffect(() => {
    if (teamMembers.length === 0) fetchTeamMembers();
  }, [teamMembers.length]);

  const membersToShow = teamMembers.length > 0 ? teamMembers : fallbackTeam;

  return (
    <Layout title={t.nav.team}>
      <PageHero
        badge={page.heroBadge}
        title={t.team.title}
        subtitle={t.team.subtitle}
        breadcrumbs={[
          { label: t.nav.home, href: "/" },
          { label: t.nav.team },
        ]}
      />

      <section className={`py-16 lg:py-24 pb-28 bg-[#F7F5EE] dark:bg-[#08120C] min-h-[60vh] ${isEn ? "" : "rtl"}`}>
        <div className="max-w-[1280px] mx-auto px-5 lg:px-10">
          {/* Leadership Highlight Banner */}
          <div className="botanical-card rounded-[32px] p-7 sm:p-10 mb-14 flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="max-w-2xl space-y-3">
              <span className="text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#5C8D2E] dark:text-[#84CC5C] block">
                {isEn ? "Agronomy & Export Leadership" : "قيادة الزراعة والتصدير"}
              </span>
              <h2 className="font-serif-editorial text-3xl sm:text-4xl font-extrabold text-[#0F381E] dark:text-white leading-tight">
                {isEn
                  ? "Expertise Rooted in Botanical Precision"
                  : "خبرة متجذرة في الدقة النباتية والتصدير"}
              </h2>
              <p className="text-sm sm:text-base text-[#526458] dark:text-[#A9BCB0] leading-relaxed">
                {isEn
                  ? "Our agronomists, ISO quality engineers, and freight specialists oversee every lot from fertile Nile Valley farms to international ports."
                  : "يشرف مهندسونا الزراعيون ومراقبو الجودة وفريق اللوجستيات على كل شحنة من مزارع وادي النيل إلى الموانئ الدولية."}
              </p>
            </div>

            <div className="rounded-2xl bg-[#0F381E] dark:bg-[#122B1B] text-white px-7 py-5 flex items-center gap-4 shrink-0 shadow-xl border border-[#84CC5C]/25">
              <FiAward className="w-10 h-10 text-[#84CC5C]" />
              <div>
                <div className="font-serif-editorial text-3xl font-extrabold !text-white leading-none">
                  50+
                </div>
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#C7E0A8] mt-1">
                  {isEn ? "Industry Specialists" : "خبير متخصص"}
                </div>
              </div>
            </div>
          </div>

          {/* Team Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-7">
            {loading ? (
              [1, 2, 3, 4].map((i) => (
                <div key={i} className="botanical-card rounded-[28px] p-5 h-[360px] animate-pulse" />
              ))
            ) : (
              membersToShow.map((member: any, i: number) => {
                const fallbackImg = `/images/team/team-${(i % 4) + 1}.jpg`;
                const imgSrc = getAssetUrl(member.image) || fallbackImg;
                return (
                  <div
                    key={member.id}
                    className="botanical-card group rounded-[28px] p-4 flex flex-col justify-between hover:-translate-y-1.5 transition-all"
                  >
                    <div>
                      <div className="h-60 rounded-[20px] overflow-hidden bg-[#FAF8F2] dark:bg-[#122318] mb-5">
                        {imgSrc ? (
                          <img
                            src={imgSrc}
                            alt={isEn ? member.name_en : member.name_ar}
                            onError={(e) => {
                              if (!e.currentTarget.src.endsWith(fallbackImg)) {
                                e.currentTarget.src = fallbackImg;
                              }
                            }}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-[#526458]">
                            <FiUsers className="w-10 h-10" />
                          </div>
                        )}
                      </div>

                      <h3 className="font-serif-editorial text-xl font-bold text-[#0F2918] dark:text-white mb-1">
                        {isEn ? member.name_en : member.name_ar}
                      </h3>
                      <span className="inline-block px-3 py-1 rounded-full bg-[#0F381E]/10 dark:bg-[#84CC5C]/15 text-[#0F381E] dark:text-[#84CC5C] text-[10px] font-extrabold uppercase tracking-wider mb-3">
                        {isEn ? member.position_en : member.position_ar}
                      </span>
                      <p className="text-xs sm:text-sm text-[#526458] dark:text-[#A9BCB0] leading-relaxed mb-5">
                        {isEn ? member.bio_en : member.bio_ar}
                      </p>
                    </div>

                    <div className="flex items-center gap-3 pt-4 border-t border-[#0F381E]/10 dark:border-white/10">
                      {member.email && (
                        <a
                          href={`mailto:${member.email}`}
                          className="w-9 h-9 rounded-full bg-[#0F381E]/10 dark:bg-[#84CC5C]/15 hover:bg-[#0F381E] dark:hover:bg-[#84CC5C] text-[#0F381E] dark:text-[#84CC5C] hover:text-white dark:hover:text-[#06160B] flex items-center justify-center transition-colors"
                        >
                          <FiMail className="w-4 h-4" />
                        </a>
                      )}
                      {member.linkedin && (
                        <a
                          href={member.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-9 h-9 rounded-full bg-[#0F381E]/10 dark:bg-[#84CC5C]/15 hover:bg-[#0A66C2] text-[#0F381E] dark:text-[#84CC5C] hover:text-white flex items-center justify-center transition-colors"
                        >
                          <FiLinkedin className="w-4 h-4" />
                        </a>
                      )}
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Team;
