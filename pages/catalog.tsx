import { useEffect } from "react";
import Layout from "@/components/Layout";
import PageHero from "@/components/PageHero";
import { useAppStore } from "@/store";
import { translations } from "@/lib/translations";
import { getAssetUrl } from "@/lib/api";
import { FiDownload, FiFileText, FiRefreshCw } from "react-icons/fi";
import { useApi } from "@/hooks/useApi";

const CatalogPage = () => {
  const { language } = useAppStore();
  const t = translations[language];
  const page = t.catalogPage;
  const isEn = language === "en";

  const { catalogs, loading: apiLoading, errors, fetchCatalogs } = useApi();
  const loading = apiLoading.catalogs;
  const error = errors.catalogs;

  useEffect(() => {
    if (catalogs.length === 0) fetchCatalogs();
  }, [catalogs.length]);

  return (
    <Layout title={t.nav.catalog}>
      <PageHero
        badge={page.heroBadge}
        title={t.catalog.title}
        subtitle={t.catalog.subtitle}
        breadcrumbs={[
          { label: t.nav.home, href: "/" },
          { label: t.nav.catalog },
        ]}
      />

      <section className={`py-16 lg:py-24 pb-28 bg-[#F7F5EE] dark:bg-[#08120C] min-h-[60vh] ${isEn ? "" : "rtl"}`}>
        <div className="max-w-[1280px] mx-auto px-5 lg:px-10">
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="botanical-card rounded-[30px] h-[420px] p-4 animate-pulse flex flex-col gap-4"
                >
                  <div className="h-56 bg-black/5 dark:bg-white/10 rounded-[20px]" />
                  <div className="h-5 w-1/3 bg-black/5 dark:bg-white/10 rounded-full" />
                  <div className="h-6 w-3/4 bg-black/5 dark:bg-white/10 rounded-lg" />
                </div>
              ))}
            </div>
          ) : error ? (
            <div className="botanical-card rounded-[32px] max-w-lg mx-auto text-center p-12 space-y-5">
              <div className="w-16 h-16 mx-auto bg-red-500/10 rounded-2xl flex items-center justify-center text-red-500">
                <FiFileText className="w-8 h-8" />
              </div>
              <p className="font-serif-editorial text-2xl font-bold text-[#0F381E] dark:text-white">
                {t.common.error}
              </p>
              <button
                onClick={fetchCatalogs}
                className="inline-flex items-center gap-2 text-xs font-bold px-7 py-3.5 rounded-full bg-[#0F381E] dark:bg-[#84CC5C] text-white dark:text-[#06160B] uppercase tracking-wider shadow-lg"
              >
                <FiRefreshCw className="w-4 h-4" />
                <span>{isEn ? "Retry" : "إعادة المحاولة"}</span>
              </button>
            </div>
          ) : catalogs.length === 0 ? (
            <div className="botanical-card rounded-[32px] max-w-lg mx-auto text-center p-12">
              <p className="font-serif-editorial text-2xl font-bold text-[#0F381E] dark:text-white">
                {t.common.noData}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {catalogs.map((catalog) => (
                <div
                  key={catalog.id}
                  className="botanical-card group rounded-[30px] p-4 flex flex-col justify-between hover:-translate-y-1.5 transition-all"
                >
                  <div className="relative h-60 rounded-[22px] overflow-hidden bg-[#FAF8F2] dark:bg-[#122318]">
                    {catalog.image ? (
                      <img
                        src={getAssetUrl(catalog.image)}
                        alt={isEn ? catalog.title_en : catalog.title_ar}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-[#5C8D2E]/40 dark:text-[#84CC5C]/40">
                        <FiFileText className="w-16 h-16" />
                      </div>
                    )}

                    {catalog.file && (
                      <div className="absolute inset-0 bg-[#0F381E]/75 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                        <a
                          href={getAssetUrl(catalog.file)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-[#0F381E] font-extrabold text-xs uppercase tracking-wider shadow-lg hover:bg-[#84CC5C] transition"
                        >
                          <FiDownload className="w-4 h-4" />
                          <span>{isEn ? "Download PDF" : "تحميل PDF"}</span>
                        </a>
                      </div>
                    )}
                  </div>

                  <div className="pt-5 px-2 pb-1 flex flex-col flex-1 justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-[10px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full bg-[#0F381E]/10 dark:bg-[#84CC5C]/15 text-[#0F381E] dark:text-[#84CC5C]">
                          {catalog.version
                            ? `${isEn ? "Version" : "الإصدار"} ${catalog.version}`
                            : isEn
                            ? "Export Guide"
                            : "دليل التصدير"}
                        </span>
                        <span className="text-[10px] font-bold uppercase tracking-widest text-[#526458] dark:text-[#A9BCB0]">
                          PDF
                        </span>
                      </div>

                      <h3 className="font-serif-editorial text-xl font-bold text-[#0F2918] dark:text-white mb-2">
                        {isEn ? catalog.title_en : catalog.title_ar}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#526458] dark:text-[#A9BCB0] leading-relaxed mb-6">
                        {isEn ? catalog.description_en : catalog.description_ar}
                      </p>
                    </div>

                    {catalog.file && (
                      <a
                        href={getAssetUrl(catalog.file)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-full bg-[#0F381E] dark:bg-[#84CC5C] text-white dark:text-[#06160B] hover:bg-[#144727] text-xs font-extrabold uppercase tracking-wider shadow-md transition"
                      >
                        <FiDownload className="w-4 h-4" />
                        <span>{isEn ? "Download Catalog" : "تحميل الكتالوج"}</span>
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
};

export default CatalogPage;
