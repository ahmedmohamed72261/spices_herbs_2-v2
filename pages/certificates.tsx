import { useEffect } from "react";
import Layout from "@/components/Layout";
import PageHero from "@/components/PageHero";
import { useAppStore } from "@/store";
import { translations } from "@/lib/translations";
import { getAssetUrl } from "@/lib/api";
import { FiAward, FiCheckCircle, FiShield } from "react-icons/fi";
import { useApi } from "@/hooks/useApi";

const Certificates = () => {
  const { language } = useAppStore();
  const t = translations[language];
  const page = t.certificatesPage;
  const isEn = language === "en";

  const { certificates, loading: apiLoading, fetchCertificates } = useApi();
  const loading = apiLoading.certificates;

  useEffect(() => {
    if (certificates.length === 0) fetchCertificates();
  }, [certificates.length]);

  const localFallbacks = [
    "/images/certificates/cert1.png",
    "/images/certificates/cert2.png",
    "/images/certificates/cert4.jpeg",
    "/images/certificates/cert5.png",
    "/images/certificates/cert6.png",
  ];

  const seen = new Set<string>();
  const resolvedCerts = certificates.map((cert, idx) => {
    const resolved = getAssetUrl(cert.image) || localFallbacks[idx % localFallbacks.length];
    const uniqueImg = seen.has(resolved)
      ? localFallbacks.find((f) => !seen.has(f)) || localFallbacks[idx % localFallbacks.length]
      : resolved;
    seen.add(uniqueImg);
    return { ...cert, uniqueImg };
  });

  return (
    <Layout title={t.nav.certificates}>
      <PageHero
        badge={page.heroBadge}
        title={t.certificates.title}
        subtitle={t.certificates.subtitle}
        breadcrumbs={[
          { label: t.nav.home, href: "/" },
          { label: t.nav.certificates },
        ]}
      />

      <section className={`py-16 lg:py-24 pb-28 bg-[#F7F5EE] dark:bg-[#08120C] min-h-[60vh] ${isEn ? "" : "rtl"}`}>
        <div className="max-w-[1280px] mx-auto px-5 lg:px-10">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#5C8D2E] dark:text-[#84CC5C] block mb-2">
              {isEn ? "Global Standards" : "معايير عالمية"}
            </span>
            <h2 className="font-serif-editorial text-3xl sm:text-4xl font-extrabold text-[#0F381E] dark:text-white mb-3">
              {isEn ? "International Certifications" : "الشهادات الدولية"}
            </h2>
            <p className="text-sm sm:text-base text-[#526458] dark:text-[#A9BCB0]">
              {isEn
                ? "Our commitment to quality and safety is validated by internationally recognized audits."
                : "التزامنا بالجودة معتمد من خلال شهادات دولية معترف بها."}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            {loading ? (
              [1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="botanical-card rounded-[32px] p-8 h-[220px] animate-pulse"
                />
              ))
            ) : (
              resolvedCerts.map((cert, i) => {
                const icons = [FiAward, FiShield, FiCheckCircle];
                const Icon = icons[i % icons.length];
                return (
                  <div
                    key={cert.id}
                    className="botanical-card group rounded-[32px] p-7 sm:p-9 flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-start gap-6 hover:-translate-y-1.5 transition-all"
                  >
                    <div className="w-24 h-24 shrink-0 rounded-2xl bg-white dark:bg-[#0D1A12] p-2.5 border border-[#0F381E]/10 dark:border-white/10 flex items-center justify-center overflow-hidden">
                      {cert.uniqueImg ? (
                        <img
                          src={cert.uniqueImg}
                          alt={isEn ? cert.title_en : cert.title_ar}
                          className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
                        />
                      ) : (
                        <Icon className="w-9 h-9 text-[#5C8D2E] dark:text-[#84CC5C]" />
                      )}
                    </div>

                    <div className="flex-1 space-y-2.5">
                      <h3 className="font-serif-editorial text-2xl font-bold text-[#0F2918] dark:text-white">
                        {isEn ? cert.title_en : cert.title_ar}
                      </h3>
                      <p className="text-sm text-[#526458] dark:text-[#A9BCB0] leading-relaxed">
                        {isEn ? cert.description_en : cert.description_ar}
                      </p>
                      <div className="pt-1 inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#5C8D2E] dark:text-[#84CC5C]">
                        <FiCheckCircle className="w-4 h-4" />
                        <span>{isEn ? "Verified Active" : "نشط وموثق"}</span>
                      </div>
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

export default Certificates;
