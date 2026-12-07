import { FormEvent, useEffect, useState } from "react";
import Link from "next/link";
import Layout from "@/components/Layout";
import { motion, AnimatePresence } from "motion/react";
import toast from "react-hot-toast";
import { useAppStore } from "@/store";
import { translations } from "@/lib/translations";
import api, { getAssetUrl } from "@/lib/api";
import { useApi } from "@/hooks/useApi";
import {
  FiArrowRight,
  FiAward,
  FiCheckCircle,
  FiChevronLeft,
  FiChevronRight,
  FiDownload,
  FiFileText,
  FiGlobe,
  FiHeadphones,
  FiPackage,
  FiPlay,
  FiShield,
  FiStar,
  FiTruck,
  FiX,
} from "react-icons/fi";
import { FaLeaf, FaMicroscope, FaMortarPestle, FaMugHot, FaSeedling, FaSpa } from "react-icons/fa";

interface Product {
  id: number | string;
  name_en: string;
  name_ar: string;
  short_description_en: string;
  short_description_ar: string;
  image: string | null;
  category?: { name_en?: string; name_ar?: string; slug?: string };
}

function SilkWaveDivider({
  backFill,
  frontFill,
  flip = false,
}: {
  backFill: string;
  frontFill: string;
  flip?: boolean;
}) {
  return (
    <div
      className={`w-full overflow-hidden leading-none pointer-events-none select-none -mt-px ${flip ? "scale-x-[-1]" : ""
        }`}
    >
      <svg
        viewBox="0 0 1440 120"
        className="block w-full h-14 sm:h-20 md:h-24"
        preserveAspectRatio="none"
      >
        <path
          d="M0,74 C340,10 720,108 1100,42 C1270,12 1370,30 1440,54 L1440,120 L0,120 Z"
          className={backFill}
        />
        <path
          d="M0,92 C300,32 660,114 1020,54 C1220,22 1350,40 1440,68 L1440,120 L0,120 Z"
          className={frontFill}
        />
      </svg>
    </div>
  );
}

const fallbackProducts: Product[] = [
  {
    id: 1,
    name_en: "Chamomile Flowers",
    name_ar: "زهور البابونج",
    short_description_en: "Sun-dried Egyptian chamomile blossoms rich in calming volatile oils.",
    short_description_ar: "زهور بابونج مصرية مجففة بالشمس غنية بالزيوت العطرية المهدئة.",
    image: "/images/product/BASIL.jpg",
    category: { name_en: "Herbal Teas", name_ar: "أعشاب الشاي", slug: "herbs" },
  },
  {
    id: 2,
    name_en: "Spearmint Leaves",
    name_ar: "أوراق النعناع",
    short_description_en: "Vibrant green crushed and whole spearmint leaves for teas and blends.",
    short_description_ar: "أوراق نعناع خضراء زاهية كاملة ومجروشة للشاي والخلطات.",
    image: "/images/product/Spearmint.jpg",
    category: { name_en: "Herbs", name_ar: "أعشاب", slug: "herbs" },
  },
  {
    id: 3,
    name_en: "Hibiscus Flowers",
    name_ar: "زهور الكركديه",
    short_description_en: "Deep crimson Aswan hibiscus petals with crisp natural tartness.",
    short_description_ar: "بتلات كركديه أسواني قرمزية غنية بمضادات الأكسدة.",
    image: "/images/product/Hibiscus.jpg",
    category: { name_en: "Dried Flowers", name_ar: "زهور مجففة", slug: "dried-flowers" },
  },
  {
    id: 4,
    name_en: "Ginger Root",
    name_ar: "جذور الزنجبيل",
    short_description_en: "Aromatic whole and milled ginger root graded for global export.",
    short_description_ar: "زنجبيل عطري كامل ومطحون بمعايير التصدير العالمية.",
    image: "/images/product/Ginger.jpg",
    category: { name_en: "Natural Spices", name_ar: "توابل طبيعية", slug: "spices" },
  },
];

const fallbackCertificates = [
  { id: "c1", title_en: "ISO 22000 Food Safety", title_ar: "أيزو 22000 لسلامة الغذاء", image: "/images/certificates/cert1.png" },
  { id: "c2", title_en: "HACCP Certified", title_ar: "اعتماد نظام الهاسب HACCP", image: "/images/certificates/cert2.png" },
  { id: "c3", title_en: "EU & USDA Organic", title_ar: "العضوية الأوروبية والأمريكية", image: "/images/certificates/cert3.png" },
  { id: "c4", title_en: "Halal & Kosher Export", title_ar: "شهادات حلال وكوشير", image: "/images/certificates/cert5.png" },
];

const fallbackTeam = [
  { id: "t1", name: "Dr. Tarek Mansour", role_en: "Chief Agronomist", role_ar: "رئيس مهندسي الزراعة", image: "/images/team/team-1.jpg" },
  { id: "t2", name: "Salma Ibrahim", role_en: "Global Export Lead", role_ar: "رئيسة قطاع التصدير", image: "/images/team/team-2.jpg" },
  { id: "t3", name: "Karim Adel", role_en: "ISO Quality Director", role_ar: "مدير الجودة والمختبرات", image: "/images/team/team-3.jpg" },
  { id: "t4", name: "Nadia El-Masry", role_en: "Freight & Customs Head", role_ar: "مديرة الشحن والجمارك", image: "/images/team/team-4.jpg" },
];

const fallbackCatalogs = [
  {
    id: "cat1",
    title_en: "2026 Organic Herbs & Teas",
    title_ar: "كتالوج الأعشاب والشاي العضوي 2026",
    desc_en: "Full moisture, essential oil %, and TBC sieve grade specifications.",
    desc_ar: "المواصفات الكاملة لنسب الرطوبة والزيوت العطرية وتدرج الطحن.",
    image: "/images/product/Spearmint.jpg",
  },
  {
    id: "cat2",
    title_en: "Egyptian Spices & Seeds",
    title_ar: "كتالوج التوابل والبذور المصرية",
    desc_en: "Optical-sorted cumin, coriander, fennel, nigella, and chili grades.",
    desc_ar: "الكمون والكزبرة والشمر وحبة البركة المفروزة بالليزر.",
    image: "/images/product/Coriander.jpg",
  },
  {
    id: "cat3",
    title_en: "Private-Label & Bulk Guide",
    title_ar: "دليل التعبئة الخاصة والبالات",
    desc_en: "Kraft multi-wall sacks, nitrogen pouches, and container load charts.",
    desc_ar: "أكياس الكرافت وحقن النيتروجين وجداول تحميل الحاويات.",
    image: "/images/export/export4.jpeg",
  },
];

const Home = () => {
  const { language } = useAppStore();
  const t = translations[language];
  const page = t.homePage;
  const isEn = language === "en";

  const {
    certificates: apiCertificates,
    teamMembers: apiTeam,
    catalogs: apiCatalogs,
    fetchCertificates,
    fetchTeamMembers,
    fetchCatalogs,
  } = useApi();

  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);
  const [testimonials, setTestimonials] = useState<any[]>([]);
  const [activeCategoryFilter, setActiveCategoryFilter] = useState("all");
  const [activeStage, setActiveStage] = useState(0);
  const [activeReviewIdx, setActiveReviewIdx] = useState(0);
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);
  const [previewImage, setPreviewImage] = useState<string | null>(null);
  const [heroVisualIdx, setHeroVisualIdx] = useState(0);
  const heroVisuals = [
    {
      id: "infusion",
      type: "image",
      src: "/images/hero-botanical-tea.jpg",
      thumb: "/images/hero-botanical-tea.jpg",
      label_en: "Botanical Essence",
      label_ar: "نقاء الأعشاب",
      tag_en: "Chamomile · Mint · Hibiscus",
      tag_ar: "بابونج · نعناع · كركديه",
    },
    {
      id: "harvest",
      type: "video",
      src: "/assets/images/slider1.mp4",
      thumb: "/assets/images/slider2.jpeg",
      label_en: "Nile Harvest",
      label_ar: "حصاد النيل",
      tag_en: "Fayoum & Minya Farms",
      tag_ar: "مزارع الفيوم والمنيا",
    },
    {
      id: "fields",
      type: "image",
      src: "/assets/images/slider2.jpeg",
      thumb: "/images/product/Spearmint.jpg",
      label_en: "Solar Drying",
      label_ar: "التجفيف الشمسي",
      tag_en: "ISO 22000 & EU Organic",
      tag_ar: "أيزو 22000 وعضوي أوروبي",
    },
  ];

  const [newsletterEmail, setNewsletterEmail] = useState("");
  const currentHeroVisual = heroVisuals[heroVisualIdx];

  useEffect(() => {
    fetchCertificates();
    fetchTeamMembers();
    fetchCatalogs();
  }, []);

  useEffect(() => {
    const fetchAll = async () => {
      try {
        const [prodRes, testRes] = await Promise.allSettled([
          api.get("/products"),
          api.get("/testimonials"),
        ]);
        if (prodRes.status === "fulfilled") {
          const items = prodRes.value.data?.data || prodRes.value.data || [];
          if (Array.isArray(items) && items.length > 0) {
            setFeaturedProducts(items.slice(0, 6));
          }
        }
        if (testRes.status === "fulfilled") {
          const items = testRes.value.data?.data || testRes.value.data || [];
          if (Array.isArray(items)) setTestimonials(items);
        }
      } catch {
        // Fallback handled below
      }
    };
    fetchAll();
  }, [language]);

  const allProducts = featuredProducts.length > 0 ? featuredProducts : fallbackProducts;
  const filteredProducts =
    activeCategoryFilter === "all"
      ? allProducts.slice(0, 4)
      : allProducts
        .filter((p) =>
          (p.category?.slug || p.category?.name_en || "")
            .toLowerCase()
            .includes(activeCategoryFilter)
        )
        .slice(0, 4);
  const productsToShow =
    filteredProducts.length > 0 ? filteredProducts : allProducts.slice(0, 4);

  const localCertFallbacks = [
    "/images/certificates/cert1.png",
    "/images/certificates/cert2.png",
    "/images/certificates/cert4.jpeg",
    "/images/certificates/cert5.png",
  ];
  const rawCerts = apiCertificates.length > 0 ? apiCertificates.slice(0, 4) : fallbackCertificates;
  const seenCertImgs = new Set<string>();
  const certsToShow = rawCerts.map((cert: any, idx: number) => {
    const resolved = getAssetUrl(cert.image) || localCertFallbacks[idx % localCertFallbacks.length];
    const uniqueImg = seenCertImgs.has(resolved)
      ? localCertFallbacks.find((f) => !seenCertImgs.has(f)) || localCertFallbacks[idx % localCertFallbacks.length]
      : resolved;
    seenCertImgs.add(uniqueImg);
    return { ...cert, resolvedImage: uniqueImg };
  });

  const teamToShow = apiTeam.length > 0 ? apiTeam.slice(0, 4) : fallbackTeam;

  const enrichedApiCatalogs = apiCatalogs.slice(0, 3).map((cat: any, idx: number) => {
    const isGeneric = !cat.title_en || cat.title_en.toLowerCase() === "catalog";
    const fb = fallbackCatalogs[idx % fallbackCatalogs.length];
    return {
      ...cat,
      title_en: isGeneric ? fb.title_en : cat.title_en,
      title_ar: !cat.title_ar || cat.title_ar === "كتالوج" ? fb.title_ar : cat.title_ar,
      description_en:
        !cat.description_en || cat.description_en.toLowerCase() === "catalog"
          ? fb.desc_en
          : cat.description_en,
      description_ar: !cat.description_ar ? fb.desc_ar : cat.description_ar,
    };
  });
  const catalogsToShow =
    enrichedApiCatalogs.length >= 3
      ? enrichedApiCatalogs
      : [...enrichedApiCatalogs, ...fallbackCatalogs.slice(enrichedApiCatalogs.length, 3)];

  const testimonialItems =
    testimonials.length > 0 ? testimonials : page.testimonialsItems;
  const currentReview =
    testimonialItems[activeReviewIdx % Math.max(testimonialItems.length, 1)] ||
    page.testimonialsItems[0];

  const categoryPills = [
    { icon: FaSeedling, label_en: "All Botanicals", label_ar: "جميع المحاصيل", slug: "all" },
    { icon: FaMugHot, label_en: "Herbal Teas", label_ar: "أعشاب الشاي", slug: "herbs" },
    { icon: FaLeaf, label_en: "Medicinal Herbs", label_ar: "أعشاب طبية", slug: "herb" },
    { icon: FaMortarPestle, label_en: "Natural Spices", label_ar: "توابل طبيعية", slug: "spice" },
    { icon: FaSpa, label_en: "Seeds & Flowers", label_ar: "بذور وزهور", slug: "seed" },
  ];

  const craftStages = [
    {
      num: "01",
      title_en: "Regenerative Nile Farming",
      title_ar: "زراعة متجددة في وادي النيل",
      desc_en:
        "Partnering directly with certified Egyptian growers in Fayoum and Minya to cultivate pesticide-free, sun-ripened botanicals.",
      desc_ar:
        "شراكة مباشرة مع مزارعين معتمدين في الفيوم والمنيا لزراعة أعشاب خالية من المبيدات وناضجة تحت شمس مصر.",
      image: "/images/about.jpg",
    },
    {
      num: "02",
      title_en: "Steam Sterilization & ISO Lab",
      title_ar: "التعقيم بالبخار والفحص المخبري",
      desc_en:
        "Every batch undergoes chemical-free steam sterilization, optical sorting, and ISO 17025 COA verification for zero pathogens.",
      desc_ar:
        "تخضع كل دفعة للتعقيم بالبخار دون كيماويات، والفرز الضوئي، وإصدار شهادة التحليل المخبري المعتمدة.",
      image: "/images/lab.jpg",
    },
    {
      num: "03",
      title_en: "Custom Cuts & Global Freight",
      title_ar: "تجهيز مخصص وشحن عالمي",
      desc_en:
        "Available in whole leaves, TBC tea-cut, crushed, or powder with nitrogen-flushed bulk bags shipped FOB/CIF to 50+ ports.",
      desc_ar:
        "متوفرة كأوراق كاملة أو تقطيع شاي أو مجروشة أو بودرة مع تعبئة محكمة وشحن بحري وجوي لأكثر من 50 ميناء.",
      image: "/images/export/export4.jpeg",
    },
  ];

  const handleNewsletter = (e: FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    toast.success(
      isEn
        ? "Thank you! You're subscribed for seasonal harvest updates."
        : "شكراً لك! تم اشتراكك في نشرة مواسم الحصاد بنجاح."
    );
    setNewsletterEmail("");
  };

  return (
    <Layout title={t.home.heroTitle}>
      {/* ══════════════════════════════════════════════════════
          §1  HERO — Clean Editorial & Landscape Bento Showcase
      ════════════════════════════════════════════════════ */}
      <section
        className={`relative pt-24 md:pt-28 pb-12 lg:pb-16 overflow-hidden bg-[#F7F5EE] dark:bg-[#08120C] ${
          isEn ? "" : "rtl"
        }`}
      >
        <div
          className="pointer-events-none absolute inset-0 opacity-35 dark:opacity-15"
          style={{
            backgroundImage:
              "radial-gradient(rgba(15, 56, 30, 0.16) 1px, transparent 1px)",
            backgroundSize: "34px 34px",
          }}
        />
        <div className="pointer-events-none absolute -top-20 -start-20 w-[420px] h-[420px] rounded-full bg-[#84CC5C]/18 dark:bg-[#84CC5C]/10 blur-[120px]" />
        <div className="pointer-events-none absolute bottom-0 end-0 w-[440px] h-[440px] rounded-full bg-[#5C8D2E]/12 dark:bg-[#1B4D2E]/30 blur-[130px]" />

        <div className="max-w-[1280px] mx-auto px-5 lg:px-10 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-center">
            {/* Left Editorial Typography */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
              className="lg:col-span-6 space-y-6"
            >
              <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white dark:bg-[#122318] border border-[#0F381E]/12 dark:border-[#84CC5C]/30 shadow-sm">
                <span className="w-2 h-2 rounded-full bg-[#5C8D2E] dark:bg-[#84CC5C] animate-pulse" />
                <span className="text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#0F381E] dark:text-[#84CC5C]">
                  {isEn ? "Falcon Herbs · Nile Valley Export" : "فالكون هيربس · تصدير وادي النيل"}
                </span>
              </div>

              <h1 className="font-serif-editorial text-4xl sm:text-5xl lg:text-[60px] font-extrabold text-[#0F381E] dark:text-white leading-[1.06] tracking-tight">
                {isEn ? (
                  <>
                    Egyptian Herbs,
                    <br />
                    <span className="text-[#5C8D2E] dark:text-[#84CC5C]">
                      Refined for the World
                    </span>
                  </>
                ) : (
                  <>
                    أجود الأعشاب المصرية،
                    <br />
                    <span className="text-[#5C8D2E] dark:text-[#84CC5C]">
                      من النيل إلى العالم
                    </span>
                  </>
                )}
              </h1>

              <p className="text-sm sm:text-base lg:text-lg text-[#526458] dark:text-[#A9BCB0] leading-relaxed max-w-xl">
                {isEn
                  ? "Direct harvest partnerships from Fayoum and Minya delivering steam-sterilized organic botanicals, optical-graded spices, and full ISO 17025 lab COA documentation."
                  : "شراكات حصاد مباشرة من الفيوم والمنيا لتوريد الأعشاب العضوية المعقمة بالبخار والتوابل المفروزة بالليزر مع شهادات تحليل مخبرية معتمدة."}
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <Link
                  href="/products"
                  className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-[#0F381E] dark:bg-[#84CC5C] text-white dark:text-[#06160B] hover:bg-[#144727] dark:hover:brightness-110 text-xs sm:text-sm font-bold shadow-xl transition-transform hover:-translate-y-0.5"
                >
                  <span>{isEn ? "Explore Portfolio" : "تصفح المنتجات"}</span>
                  <FiArrowRight className={`w-4 h-4 ${isEn ? "" : "rotate-180"}`} />
                </Link>

                <button
                  type="button"
                  onClick={() => setIsVideoModalOpen(true)}
                  className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-white dark:bg-[#122318] border border-[#0F381E]/12 dark:border-[#84CC5C]/25 text-xs sm:text-sm font-bold text-[#0F2918] dark:text-white hover:border-[#5C8D2E] transition-colors shadow-sm"
                >
                  <span className="w-9 h-9 rounded-full bg-[#0F381E]/10 dark:bg-[#84CC5C]/15 flex items-center justify-center text-[#0F381E] dark:text-[#84CC5C]">
                    <FiPlay className="w-3.5 h-3.5 fill-current ms-0.5" />
                  </span>
                  <span>{isEn ? "Watch Harvest Film" : "شاهد فيلم الحصاد"}</span>
                </button>
              </div>

              {/* Clean Metrics Row */}
              <div className="pt-5 border-t border-[#0F381E]/12 dark:border-white/10 grid grid-cols-3 gap-6 max-w-lg">
                <div>
                  <div className="font-serif-editorial text-2xl sm:text-3xl font-extrabold text-[#0F381E] dark:text-white">
                    1,500+
                  </div>
                  <div className="text-xs font-semibold text-[#526458] dark:text-[#A9BCB0] mt-0.5">
                    {isEn ? "Shipments Exported" : "شحنة تصديرية"}
                  </div>
                </div>
                <div>
                  <div className="font-serif-editorial text-2xl sm:text-3xl font-extrabold text-[#0F381E] dark:text-white">
                    50+
                  </div>
                  <div className="text-xs font-semibold text-[#526458] dark:text-[#A9BCB0] mt-0.5">
                    {isEn ? "Global Markets" : "دولة مستوردة"}
                  </div>
                </div>
                <div>
                  <div className="font-serif-editorial text-2xl sm:text-3xl font-extrabold text-[#5C8D2E] dark:text-[#84CC5C]">
                    99.8%
                  </div>
                  <div className="text-xs font-semibold text-[#526458] dark:text-[#A9BCB0] mt-0.5">
                    {isEn ? "Purity Certified" : "نقاء معتمد"}
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right Multi-Layered Botanical Hero Collage */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.65, delay: 0.08 }}
              className="lg:col-span-6 w-full relative pt-2 pb-6 sm:pb-4"
            >
              {/* Soft Sunlit Aura Behind Collage */}
              <div className="pointer-events-none absolute -inset-4 rounded-full bg-gradient-to-tr from-[#5C8D2E]/20 via-[#84CC5C]/15 to-transparent blur-3xl" />

              {/* Floating Top-End Organic Seal */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                className="hidden sm:flex absolute -top-3 end-4 z-30 items-center gap-2.5 px-4 py-2 rounded-full bg-white/95 dark:bg-[#122318]/95 backdrop-blur-xl border border-[#0F381E]/10 dark:border-[#84CC5C]/30 shadow-xl"
              >
                <span className="w-7 h-7 rounded-full bg-[#0F381E] dark:bg-[#84CC5C] text-white dark:text-[#06160B] flex items-center justify-center">
                  <FaLeaf className="w-3.5 h-3.5" />
                </span>
                <div className="leading-tight">
                  <span className="block text-[10px] font-extrabold uppercase tracking-wider text-[#5C8D2E] dark:text-[#84CC5C]">
                    {isEn ? "100% Certified" : "معتمد 100%"}
                  </span>
                  <span className="block text-xs font-bold text-[#0F2918] dark:text-white">
                    {isEn ? "EU & USDA Organic" : "عضوي أوروبي وأمريكي"}
                  </span>
                </div>
              </motion.div>

              {/* Main Elevated Visual Frame (No Stiff Outer Container) */}
              <div className="relative z-10 rounded-[34px] overflow-hidden aspect-[16/10.5] bg-[#0F381E] dark:bg-[#122318] shadow-[0_28px_70px_rgba(15,56,30,0.2)] dark:shadow-[0_28px_70px_rgba(0,0,0,0.65)] ring-1 ring-[#0F381E]/10 dark:ring-[#84CC5C]/25">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentHeroVisual.id}
                    initial={{ opacity: 0.25, scale: 1.02 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0.25 }}
                    transition={{ duration: 0.4 }}
                    className="w-full h-full"
                  >
                    {currentHeroVisual.type === "video" ? (
                      <video
                        src={currentHeroVisual.src}
                        autoPlay
                        muted
                        loop
                        playsInline
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <img
                        src={currentHeroVisual.src}
                        alt={isEn ? currentHeroVisual.label_en : currentHeroVisual.label_ar}
                        className="w-full h-full object-cover"
                      />
                    )}
                  </motion.div>
                </AnimatePresence>

                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0F381E]/55 via-transparent to-transparent" />
              </div>

              {/* Overlapping Dimensional Floating Bottom Row */}
              <div className="relative z-20 -mt-10 px-3 sm:px-5 flex flex-col sm:flex-row items-stretch sm:items-end justify-between gap-3.5">
                {/* Floating Forest-Green Origin Card */}
                <div className="rounded-2xl bg-[#0F381E] dark:bg-[#102919] text-white px-5 py-4 shadow-2xl border border-[#84CC5C]/30 flex items-center justify-between gap-4 sm:min-w-[260px]">
                  <div>
                    <span className="inline-flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#84CC5C]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#84CC5C] animate-pulse" />
                      {isEn ? currentHeroVisual.tag_en : currentHeroVisual.tag_ar}
                    </span>
                    <div className="font-serif-editorial text-base sm:text-lg font-bold !text-white mt-0.5">
                      {isEn ? currentHeroVisual.label_en : currentHeroVisual.label_ar}
                    </div>
                  </div>
                  <Link
                    href="/contact"
                    aria-label={isEn ? "Request Sample" : "اطلب عينة"}
                    className="w-9 h-9 rounded-full bg-[#84CC5C] text-[#06160B] hover:bg-white flex items-center justify-center shrink-0 transition shadow-md"
                  >
                    <FiArrowRight className={`w-4 h-4 ${isEn ? "" : "rotate-180"}`} />
                  </Link>
                </div>

                {/* Floating Compact Botanical Specimen Dock */}
                <div className="botanical-pill-bar rounded-2xl p-2 flex items-center justify-center gap-2 self-center sm:self-auto">
                  {heroVisuals.map((item, idx) => {
                    const active = heroVisualIdx === idx;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setHeroVisualIdx(idx)}
                        title={isEn ? item.label_en : item.label_ar}
                        className={`relative group rounded-xl p-1 transition-all ${
                          active
                            ? "ring-2 ring-[#0F381E] dark:ring-[#84CC5C] bg-[#0F381E]/10 dark:bg-[#84CC5C]/20 scale-105"
                            : "opacity-75 hover:opacity-100 hover:scale-105"
                        }`}
                      >
                        <img
                          src={item.thumb}
                          alt={isEn ? item.label_en : item.label_ar}
                          className="w-12 h-12 sm:w-14 sm:h-14 rounded-lg object-cover"
                        />
                        <span
                          className={`absolute -bottom-1 -end-1 w-5 h-5 rounded-full text-[9px] font-extrabold flex items-center justify-center shadow ${
                            active
                              ? "bg-[#0F381E] dark:bg-[#84CC5C] text-white dark:text-[#06160B]"
                              : "bg-white dark:bg-[#182E20] text-[#0F2918] dark:text-white"
                          }`}
                        >
                          {idx + 1}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Subtle Gradient Mist Transition */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-[#0F381E]/15 dark:via-[#84CC5C]/20 to-transparent" />

      {/* ══════════════════════════════════════════════════════
          §2  ABOUT & 3-STAGE CRAFT BENTO (/about)
      ════════════════════════════════════════════════════ */}
      <section className={`py-14 lg:py-20 bg-[#F1EFE3] dark:bg-[#0B1710] ${isEn ? "" : "rtl"}`}>
        <div className="max-w-[1280px] mx-auto px-5 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-5 rounded-[30px] bg-[#0F381E] dark:bg-[#122B1B] text-white p-7 sm:p-8 shadow-2xl border border-[#84CC5C]/20 flex flex-col justify-between relative overflow-hidden">
              <div className="pointer-events-none absolute -top-14 -end-14 w-44 h-44 rounded-full bg-[#84CC5C]/20 blur-3xl" />

              <div>
                <span className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#84CC5C] mb-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#84CC5C] animate-pulse" />
                  {isEn ? "From Soil To Port" : "من التربة إلى الميناء"}
                </span>
                <h2 className="font-serif-editorial text-2xl sm:text-3xl font-extrabold text-white mb-5">
                  {isEn ? "3-Stage Botanical Craft" : "رحلة الجودة في 3 مراحل"}
                </h2>

                <div className="flex items-center gap-2 mb-6">
                  {craftStages.map((s, idx) => (
                    <button
                      key={s.num}
                      type="button"
                      onClick={() => setActiveStage(idx)}
                      className={`px-4 py-1.5 rounded-full text-xs font-extrabold transition-all ${activeStage === idx
                          ? "bg-[#84CC5C] text-[#06160B] shadow-md"
                          : "bg-white/10 text-white/75 hover:bg-white/20"
                        }`}
                    >
                      {s.num}
                    </button>
                  ))}
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={craftStages[activeStage].num}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25 }}
                    className="space-y-3"
                  >
                    <h3 className="text-lg font-bold text-[#C7E0A8]">
                      {isEn ? craftStages[activeStage].title_en : craftStages[activeStage].title_ar}
                    </h3>
                    <p className="text-sm text-white/80 leading-relaxed">
                      {isEn ? craftStages[activeStage].desc_en : craftStages[activeStage].desc_ar}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="mt-6 pt-5 border-t border-white/15 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <img
                    src={craftStages[activeStage].image}
                    alt="Stage Preview"
                    className="w-12 h-12 rounded-xl object-cover border border-white/25"
                  />
                  <span className="text-xs font-bold text-white/85">
                    {isEn ? "ISO 17025 Audited" : "تدقيق ISO 17025"}
                  </span>
                </div>
                <Link
                  href="/export"
                  className="text-xs font-extrabold uppercase tracking-wider text-[#84CC5C] hover:text-white inline-flex items-center gap-1 transition-colors"
                >
                  <span>{isEn ? "Export Hub" : "بوابة التصدير"}</span>
                  <FiArrowRight className={`w-3.5 h-3.5 ${isEn ? "" : "rotate-180"}`} />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-4 botanical-card rounded-[30px] p-4 flex flex-col justify-between group">
              <div className="relative aspect-[16/10] rounded-[22px] overflow-hidden bg-[#FAF8F2] dark:bg-[#122318]">
                <img
                  src="/images/about.jpg"
                  alt="Egyptian Herb Harvest"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F381E]/75 via-transparent to-transparent" />
                <div className="absolute bottom-3 start-3 end-3 flex items-center justify-between text-white">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-[#C7E0A8]">
                    {isEn ? "25+ Years Heritage" : "+25 عاماً من الخبرة"}
                  </span>
                  <span className="text-[11px] font-bold bg-white/20 backdrop-blur-md px-2.5 py-1 rounded-full">
                    EU & USDA
                  </span>
                </div>
              </div>

              <div className="p-3 pt-4 flex flex-col flex-1 justify-between">
                <div>
                  <h3 className="font-serif-editorial text-xl font-bold text-[#0F2918] dark:text-white mb-2">
                    {isEn ? "About Falcon Herbs" : "عن فالكون هيربس"}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#526458] dark:text-[#A9BCB0] leading-relaxed">
                    {isEn
                      ? "Direct partnerships with smallholder and commercial Nile Delta farms for consistent seasonal supply."
                      : "شراكات مباشرة مع المزارع المصرية لضمان استمرارية التوريد وجودة المحاصيل في كل موسم."}
                  </p>
                </div>
                <Link
                  href="/about"
                  className="mt-4 inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#0F381E] dark:text-[#84CC5C] hover:text-[#5C8D2E] transition-colors"
                >
                  <span>{isEn ? "Discover Our Story" : "اكتشف قصتنا"}</span>
                  <FiArrowRight className={`w-3.5 h-3.5 ${isEn ? "" : "rotate-180"}`} />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-3 botanical-card rounded-[30px] p-6 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-[#0F381E]/10 dark:bg-[#84CC5C]/15 text-[#0F381E] dark:text-[#84CC5C] flex items-center justify-center">
                  <FiAward className="w-6 h-6" />
                </div>
                <h3 className="font-serif-editorial text-xl font-bold text-[#0F2918] dark:text-white">
                  {isEn ? "Global Compliance" : "اعتمادات دولية"}
                </h3>
                <ul className="space-y-2.5 text-xs font-semibold text-[#526458] dark:text-[#A9BCB0]">
                  {[
                    "ISO 22000 & HACCP",
                    "EU & USDA Organic",
                    "Halal & Kosher",
                    "EUR.1 & Phytosanitary",
                  ].map((cert, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <FiCheckCircle className="w-4 h-4 text-[#5C8D2E] dark:text-[#84CC5C] shrink-0" />
                      <span>{cert}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Link
                href="/certificates"
                className="mt-6 w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#0F381E] dark:bg-[#84CC5C] text-white dark:text-[#06160B] py-3 px-4 text-xs font-bold uppercase tracking-wider hover:bg-[#144727] transition"
              >
                <span>{isEn ? "View Certificates" : "عرض الشهادات"}</span>
                <FiArrowRight className={`w-3.5 h-3.5 ${isEn ? "" : "rotate-180"}`} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Subtle Gradient Mist Transition */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-[#0F381E]/15 dark:via-[#84CC5C]/20 to-transparent" />

      {/* ══════════════════════════════════════════════════════
          §3  CURATED BOTANICAL PORTFOLIO (/products)
      ════════════════════════════════════════════════════ */}
      <section className={`py-14 lg:py-16 bg-[#F7F5EE] dark:bg-[#08120C] ${isEn ? "" : "rtl"}`}>
        <div className="max-w-[1280px] mx-auto px-5 lg:px-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <span className="text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#5C8D2E] dark:text-[#84CC5C] block mb-2">
                {isEn ? "Export Portfolio" : "تشكيلة التصدير"}
              </span>
              <h2 className="font-serif-editorial text-3xl sm:text-4xl font-extrabold text-[#0F381E] dark:text-white">
                {isEn ? "Curated Egyptian Botanicals" : "أجود المحاصيل النباتية المصرية"}
              </h2>
            </div>

            <div className="botanical-pill-bar rounded-full p-1.5 inline-flex items-center gap-1 flex-wrap self-start lg:self-auto">
              {categoryPills.map((cat) => {
                const Icon = cat.icon;
                const active = activeCategoryFilter === cat.slug;
                return (
                  <button
                    key={cat.slug}
                    type="button"
                    onClick={() => setActiveCategoryFilter(cat.slug)}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-[11px] font-bold whitespace-nowrap transition-all ${active
                        ? "bg-[#0F381E] dark:bg-[#84CC5C] text-white dark:text-[#06160B] shadow-md"
                        : "text-[#526458] dark:text-[#A9BCB0] hover:text-[#0F381E] dark:hover:text-white"
                      }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{isEn ? cat.label_en : cat.label_ar}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {productsToShow.map((prod) => {
              const rawName = isEn ? prod.name_en : prod.name_ar || prod.name_en;
              const pName =
                rawName === rawName.toUpperCase()
                  ? rawName.charAt(0).toUpperCase() + rawName.slice(1).toLowerCase()
                  : rawName;
              const pDesc = isEn
                ? prod.short_description_en
                : prod.short_description_ar || prod.short_description_en;
              const pCat = isEn
                ? prod.category?.name_en || "Botanical"
                : prod.category?.name_ar || "نباتات طبية";
              const imgUrl =
                getAssetUrl(prod.image || "/images/product/BASIL.jpg") ||
                "/images/product/BASIL.jpg";

              return (
                <div
                  key={prod.id}
                  className="botanical-card group rounded-[26px] p-3.5 flex flex-col justify-between hover:-translate-y-1.5 transition-all duration-300"
                >
                  <div className="relative aspect-[4/3] rounded-[18px] overflow-hidden bg-[#FAF8F2] dark:bg-[#122318]">
                    <img
                      src={imgUrl}
                      alt={pName}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute top-3 start-3 px-3 py-1 rounded-full bg-[#0F381E]/90 dark:bg-[#84CC5C] text-white dark:text-[#06160B] text-[10px] font-extrabold uppercase tracking-wider">
                      {pCat}
                    </span>
                    <button
                      type="button"
                      onClick={() => setPreviewImage(imgUrl)}
                      aria-label="Zoom image"
                      className="absolute top-3 end-3 w-8 h-8 rounded-full bg-white/90 dark:bg-[#0D1A12]/90 text-[#0F381E] dark:text-[#84CC5C] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-sm"
                    >
                      <FiGlobe className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="pt-4 px-1.5 pb-1 flex flex-col flex-1 justify-between">
                    <div>
                      <h3 className="font-serif-editorial text-lg font-bold text-[#0F2918] dark:text-white mb-1 line-clamp-1">
                        <Link href={`/products/${prod.id}`}>{pName}</Link>
                      </h3>
                      <p className="text-xs text-[#526458] dark:text-[#A9BCB0] line-clamp-2 leading-relaxed mb-4">
                        {pDesc}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-[#0F381E]/10 dark:border-white/10 flex items-center justify-between">
                      <Link
                        href={`/products/${prod.id}`}
                        className="text-xs font-extrabold text-[#0F381E] dark:text-[#84CC5C] hover:text-[#5C8D2E] uppercase tracking-wider"
                      >
                        {isEn ? "View Specs" : "المواصفات"}
                      </Link>
                      <Link
                        href="/contact"
                        className="px-3.5 py-1.5 rounded-full bg-[#0F381E]/10 dark:bg-[#84CC5C]/15 hover:bg-[#0F381E] dark:hover:bg-[#84CC5C] text-[#0F381E] dark:text-[#84CC5C] hover:text-white dark:hover:text-[#06160B] text-[11px] font-bold transition-colors"
                      >
                        {isEn ? "Inquire" : "استفسار"}
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="text-center mt-10">
            <Link
              href="/products"
              className="inline-flex items-center gap-2.5 px-8 py-3.5 rounded-full bg-[#0F381E] dark:bg-[#84CC5C] text-white dark:text-[#06160B] hover:bg-[#144727] text-xs font-bold uppercase tracking-wider shadow-lg transition"
            >
              <span>{isEn ? "View All Products" : "عرض جميع المنتجات"}</span>
              <FiArrowRight className={`w-4 h-4 ${isEn ? "" : "rotate-180"}`} />
            </Link>
          </div>
        </div>
      </section>

      {/* LAYERED SILK WAVE -> Deep Forest Export Band (#0F381E / #06120B) */}
      <div className="bg-[#F7F5EE] dark:bg-[#08120C]">
        <SilkWaveDivider
          backFill="fill-[#5C8D2E]/25 dark:fill-[#84CC5C]/15"
          frontFill="fill-[#0F381E] dark:fill-[#06120B]"
        />
      </div>

      {/* ══════════════════════════════════════════════════════
          §4  GLOBAL EXPORT SERVICES & HARVEST LAB (/export)
      ════════════════════════════════════════════════════ */}
      <section className={`py-16 lg:py-20 bg-[#0F381E] dark:bg-[#06120B] text-white ${isEn ? "" : "rtl"}`}>
        <div className="max-w-[1280px] mx-auto px-5 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6">
              <div className="rounded-[32px] bg-white/10 border border-white/15 p-3 backdrop-blur-xl shadow-2xl">
                <div className="relative aspect-[16/10] rounded-[24px] overflow-hidden bg-[#06160B] group">
                  <img
                    src="/images/lab.jpg"
                    alt={isEn ? "Quality & Processing Lab" : "مختبر الجودة والمعالجة"}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-[#06160B]/45 flex items-center justify-center">
                    <button
                      type="button"
                      onClick={() => setIsVideoModalOpen(true)}
                      aria-label="Play Harvest Film"
                      className="w-20 h-20 rounded-full bg-[#84CC5C] text-[#06160B] hover:bg-white flex items-center justify-center shadow-2xl transition hover:scale-110"
                    >
                      <FiPlay className="w-7 h-7 fill-current ms-1" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-5">
              <span className="text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#84CC5C] block">
                {isEn ? "Export Logistics & Processing" : "خدمات التصدير والتجهيز"}
              </span>
              <h2 className="font-serif-editorial text-3xl sm:text-4xl font-extrabold text-white leading-tight">
                {isEn ? "Zero-Compromise Export Precision" : "دقة تصدير بدون أي تنازلات"}
              </h2>

              {[
                {
                  icon: FaMicroscope,
                  title: isEn ? "Chemical-Free Steam Sterilization" : "تعقيم بالبخار خالٍ من الكيماويات",
                  desc: isEn
                    ? "Meets strict EU/USDA microbiological thresholds while preserving volatile essential oils."
                    : "يطابق المعايير الأوروبية والأمريكية الصارمة مع الحفاظ على الزيوت العطرية.",
                },
                {
                  icon: FiTruck,
                  title: isEn ? "FOB / CIF Global Sea & Air Freight" : "شحن بحري وجوي عالمي",
                  desc: isEn
                    ? "Every container ships with COA, EUR.1, Phytosanitary, and Origin certificates."
                    : "تُشحن كل حاوية مع شهادات التحليل والمنشأ والحجر الزراعي.",
                },
                {
                  icon: FiPackage,
                  title: isEn ? "Tailored Cuts & Private-Label Packing" : "تقطيع مخصص وتعبئة خاصة",
                  desc: isEn
                    ? "Whole leaves, TBC tea-cut, crushed, or powder in bulk kraft sacks or retail pouches."
                    : "أوراق كاملة أو قص شاي أو مجروش أو بودرة في عبوات جملة أو تجزئة.",
                },
              ].map((item, i) => {
                const Icon = item.icon;
                return (
                  <div
                    key={i}
                    className="rounded-2xl bg-white/10 border border-white/15 backdrop-blur-md p-4 sm:p-5 flex items-start gap-4"
                  >
                    <div className="w-11 h-11 rounded-xl bg-[#84CC5C]/20 text-[#84CC5C] flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-bold text-base text-white">{item.title}</h3>
                      <p className="text-xs sm:text-sm text-white/75 mt-1 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                );
              })}

              <div className="pt-2">
                <Link
                  href="/export"
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#84CC5C] text-[#06160B] hover:bg-white text-xs font-extrabold uppercase tracking-wider shadow-lg transition"
                >
                  <span>{isEn ? "Explore Export Services" : "استكشف خدمات التصدير"}</span>
                  <FiArrowRight className={`w-4 h-4 ${isEn ? "" : "rotate-180"}`} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* LAYERED SILK WAVE -> Cream (#F7F5EE / #08120C) */}
      <div className="bg-[#0F381E] dark:bg-[#06120B]">
        <SilkWaveDivider
          backFill="fill-[#84CC5C]/20 dark:fill-[#84CC5C]/12"
          frontFill="fill-[#F7F5EE] dark:fill-[#08120C]"
          flip
        />
      </div>

      {/* ══════════════════════════════════════════════════════
          §5  CERTIFICATES & ACCREDITATIONS (/certificates)
      ════════════════════════════════════════════════════ */}
      <section className={`py-14 lg:py-20 bg-[#F7F5EE] dark:bg-[#08120C] ${isEn ? "" : "rtl"}`}>
        <div className="max-w-[1280px] mx-auto px-5 lg:px-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#5C8D2E] dark:text-[#84CC5C] block mb-2">
                {isEn ? "Quality Accreditations" : "الاعتمادات الدولية"}
              </span>
              <h2 className="font-serif-editorial text-3xl sm:text-4xl font-extrabold text-[#0F381E] dark:text-white">
                {isEn ? "Internationally Audited Standards" : "شهادات ومعايير جودة معتمدة"}
              </h2>
            </div>
            <Link
              href="/certificates"
              className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#0F381E] dark:text-[#84CC5C] hover:text-[#5C8D2E]"
            >
              <span>{isEn ? "View All Certificates" : "عرض جميع الشهادات"}</span>
              <FiArrowRight className={`w-4 h-4 ${isEn ? "" : "rotate-180"}`} />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {certsToShow.map((cert: any) => {
              const title = isEn ? cert.title_en || cert.name_en || cert.title : cert.title_ar || cert.name_ar || cert.title_en;
              const imgSrc = cert.resolvedImage || "/images/certificates/cert1.png";
              return (
                <Link
                  key={cert.id}
                  href="/certificates"
                  className="botanical-card group rounded-[26px] p-4 flex flex-col justify-between hover:-translate-y-1.5 transition-all"
                >
                  <div className="h-52 rounded-[18px] bg-white dark:bg-[#0D1A12] p-4 flex items-center justify-center border border-[#0F381E]/5 dark:border-white/10">
                    <img
                      src={imgSrc}
                      alt={title}
                      className="max-h-full w-full object-contain group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="pt-4 flex items-center justify-between gap-2">
                    <h3 className="font-bold text-sm text-[#0F2918] dark:text-white line-clamp-1">
                      {title}
                    </h3>
                    <FiShield className="w-4 h-4 text-[#5C8D2E] dark:text-[#84CC5C] shrink-0" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Subtle Gradient Mist Transition */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-[#0F381E]/15 dark:via-[#84CC5C]/20 to-transparent" />

      {/* ══════════════════════════════════════════════════════
          §6  SEASONAL CATALOGS (/catalog)
      ════════════════════════════════════════════════════ */}
      <section className={`py-14 lg:py-20 bg-[#F1EFE3] dark:bg-[#0B1710] ${isEn ? "" : "rtl"}`}>
        <div className="max-w-[1280px] mx-auto px-5 lg:px-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#5C8D2E] dark:text-[#84CC5C] block mb-2">
                {isEn ? "Technical Documentation" : "الأدلة والكتالوجات"}
              </span>
              <h2 className="font-serif-editorial text-3xl sm:text-4xl font-extrabold text-[#0F381E] dark:text-white">
                {isEn ? "Export Catalogs & Specs" : "كتالوجات التصدير والمواصفات"}
              </h2>
            </div>
            <Link
              href="/catalog"
              className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#0F381E] dark:text-[#84CC5C] hover:text-[#5C8D2E]"
            >
              <span>{isEn ? "Browse All PDFs" : "تصفح جميع الكتالوجات"}</span>
              <FiArrowRight className={`w-4 h-4 ${isEn ? "" : "rotate-180"}`} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {catalogsToShow.map((cat: any) => {
              const title = isEn ? cat.title_en : cat.title_ar || cat.title_en;
              const desc = isEn ? cat.description_en || cat.desc_en : cat.description_ar || cat.desc_ar;
              const imgSrc = getAssetUrl(cat.image) || "/images/product/Spearmint.jpg";
              const pdfHref = cat.file ? getAssetUrl(cat.file) : "/catalog";

              return (
                <div
                  key={cat.id}
                  className="botanical-card group rounded-[28px] p-4 flex flex-col justify-between hover:-translate-y-1.5 transition-all"
                >
                  <div className="h-48 rounded-[20px] overflow-hidden bg-[#FAF8F2] dark:bg-[#122318]">
                    <img
                      src={imgSrc}
                      alt={title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="pt-4 px-1 flex flex-col flex-1 justify-between">
                    <div>
                      <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#5C8D2E] dark:text-[#84CC5C] uppercase tracking-wider mb-1.5">
                        <FiFileText className="w-3.5 h-3.5" />
                        <span>{isEn ? "Export PDF Guide" : "دليل PDF معتمد"}</span>
                      </div>
                      <h3 className="font-serif-editorial text-lg font-bold text-[#0F2918] dark:text-white mb-1.5">
                        {title}
                      </h3>
                      <p className="text-xs text-[#526458] dark:text-[#A9BCB0] line-clamp-2 mb-4">
                        {desc}
                      </p>
                    </div>
                    <Link
                      href={pdfHref || "/catalog"}
                      target={cat.file ? "_blank" : undefined}
                      className="inline-flex items-center justify-center gap-2 w-full py-2.5 rounded-full bg-[#0F381E] dark:bg-[#84CC5C] text-white dark:text-[#06160B] text-xs font-bold hover:bg-[#144727] transition"
                    >
                      <FiDownload className="w-3.5 h-3.5" />
                      <span>{isEn ? "Download / View Catalog" : "عرض وتحميل الكتالوج"}</span>
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Subtle Gradient Mist Transition */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-[#0F381E]/15 dark:via-[#84CC5C]/20 to-transparent" />

      {/* ══════════════════════════════════════════════════════
          §7  AGRONOMY & EXPORT TEAM PREVIEW (/team)
      ════════════════════════════════════════════════════ */}
      <section className={`py-14 lg:py-20 bg-[#F7F5EE] dark:bg-[#08120C] ${isEn ? "" : "rtl"}`}>
        <div className="max-w-[1280px] mx-auto px-5 lg:px-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#5C8D2E] dark:text-[#84CC5C] block mb-2">
                {isEn ? "Agronomy & Logistics Experts" : "خبراء الزراعة والتصدير"}
              </span>
              <h2 className="font-serif-editorial text-3xl sm:text-4xl font-extrabold text-[#0F381E] dark:text-white">
                {isEn ? "Meet Our Leadership Team" : "فريق القيادة والجودة"}
              </h2>
            </div>
            <Link
              href="/team"
              className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#0F381E] dark:text-[#84CC5C] hover:text-[#5C8D2E]"
            >
              <span>{isEn ? "Meet Full Team" : "تعرف على الفريق الكامل"}</span>
              <FiArrowRight className={`w-4 h-4 ${isEn ? "" : "rotate-180"}`} />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {teamToShow.map((member: any, idx: number) => {
              const role = isEn
                ? member.position_en || member.role_en || member.position
                : member.position_ar || member.role_ar || member.position_en;
              const fallbackTeamImg = `/images/team/team-${(idx % 4) + 1}.jpg`;
              const imgSrc = getAssetUrl(member.image) || fallbackTeamImg;
              return (
                <Link
                  key={member.id}
                  href="/team"
                  className="botanical-card group rounded-[26px] p-3.5 text-center hover:-translate-y-1.5 transition-all"
                >
                  <div className="h-64 rounded-[20px] overflow-hidden bg-[#FAF8F2] dark:bg-[#122318]">
                    <img
                      src={imgSrc}
                      alt={member.name}
                      onError={(e) => {
                        const target = e.currentTarget;
                        if (!target.src.endsWith(fallbackTeamImg)) {
                          target.src = fallbackTeamImg;
                        }
                      }}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="pt-4 pb-1">
                    <h3 className="font-serif-editorial text-lg font-bold text-[#0F2918] dark:text-white">
                      {member.name}
                    </h3>
                    <p className="text-xs font-bold text-[#5C8D2E] dark:text-[#84CC5C] mt-0.5">
                      {role}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Subtle Gradient Mist Transition */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-[#0F381E]/15 dark:via-[#84CC5C]/20 to-transparent" />

      {/* ══════════════════════════════════════════════════════
          §8  TESTIMONIALS & DIRECT EXPORT DESK (/contact)
      ════════════════════════════════════════════════════ */}
      <section className={`py-14 lg:py-20 bg-[#F1EFE3] dark:bg-[#0B1710] pb-28 ${isEn ? "" : "rtl"}`}>
        <div className="max-w-[1280px] mx-auto px-5 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
              <div className="md:col-span-5 space-y-4">
                <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#5C8D2E] dark:text-[#84CC5C] block">
                  {isEn ? "Global Partners" : "آراء شركائنا"}
                </span>
                <h2 className="font-serif-editorial text-3xl font-extrabold text-[#0F381E] dark:text-white leading-tight">
                  {isEn ? "Trusted Across 50+ Countries" : "ثقة عالمية في أكثر من 50 دولة"}
                </h2>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white dark:bg-[#122318] border border-[#0F381E]/15 dark:border-[#84CC5C]/25 text-xs font-bold text-[#0F381E] dark:text-white hover:border-[#5C8D2E] transition shadow-sm"
                >
                  <span>{isEn ? "Contact Export Desk" : "تواصل مع مكتب التصدير"}</span>
                  <FiArrowRight className={`w-3.5 h-3.5 ${isEn ? "" : "rotate-180"}`} />
                </Link>
              </div>

              <div className="md:col-span-7 flex items-center gap-3">
                <div className="botanical-card rounded-[26px] p-6 flex-1 space-y-4">
                  <div className="flex items-center gap-3.5">
                    <img
                      src={currentReview?.image || "/assets/images/themex-team2.jpg"}
                      alt={currentReview?.name || "Client"}
                      onError={(e) => {
                        e.currentTarget.src = "/assets/images/themex-team2.jpg";
                      }}
                      className="w-12 h-12 rounded-full object-cover ring-2 ring-[#5C8D2E]/30"
                    />
                    <div>
                      <h4 className="font-bold text-sm text-[#0F2918] dark:text-white">
                        {isEn
                          ? currentReview?.name || "Sara Ahmed"
                          : currentReview?.name_ar || currentReview?.name || "سارة أحمد"}
                      </h4>
                      <div className="flex items-center gap-0.5 text-[#EAB308] mt-0.5">
                        {[...Array(5)].map((_, i) => (
                          <FiStar key={i} className="w-3 h-3 fill-current" />
                        ))}
                      </div>
                    </div>
                  </div>
                  <p className="text-xs sm:text-sm text-[#526458] dark:text-[#A9BCB0] leading-relaxed">
                    &ldquo;
                    {isEn
                      ? currentReview?.content ||
                      currentReview?.quote ||
                      "Falcon Herbs consistently delivers vibrant color, rich essential oils, and spotless COA paperwork."
                      : currentReview?.content_ar ||
                      currentReview?.quote_ar ||
                      "تقدم فالكون هيربس جودة استثنائية وزيوتاً عطرية غنية مع توثيق مخبري دقيق في كل شحنة."}
                    &rdquo;
                  </p>
                </div>

                <div className="flex flex-col gap-2">
                  <button
                    type="button"
                    aria-label="Previous review"
                    onClick={() =>
                      setActiveReviewIdx(
                        (prev) => (prev - 1 + testimonialItems.length) % testimonialItems.length
                      )
                    }
                    className="w-8 h-8 rounded-full bg-white dark:bg-[#122318] border border-[#0F381E]/15 dark:border-white/15 text-[#0F381E] dark:text-white flex items-center justify-center hover:bg-[#0F381E] hover:text-white transition"
                  >
                    <FiChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next review"
                    onClick={() =>
                      setActiveReviewIdx((prev) => (prev + 1) % testimonialItems.length)
                    }
                    className="w-8 h-8 rounded-full bg-white dark:bg-[#122318] border border-[#0F381E]/15 dark:border-white/15 text-[#0F381E] dark:text-white flex items-center justify-center hover:bg-[#0F381E] hover:text-white transition"
                  >
                    <FiChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-[28px] bg-gradient-to-br from-[#0F381E] to-[#1D5430] dark:from-[#123620] dark:to-[#0A2213] text-white p-7 sm:p-8 shadow-2xl border border-[#84CC5C]/25 relative overflow-hidden">
                <div className="pointer-events-none absolute -top-10 -end-10 w-36 h-36 rounded-full bg-[#84CC5C]/20 blur-2xl" />
                <div className="flex items-center gap-2 text-[#C7E0A8] text-xs font-bold uppercase tracking-wider mb-2 relative z-10">
                  <FiHeadphones className="w-4 h-4" />
                  <span>{isEn ? "Seasonal Harvest Desk" : "نشرة مواسم الحصاد"}</span>
                </div>
                <h3 className="font-serif-editorial text-2xl sm:text-3xl font-extrabold !text-white leading-tight mb-2 relative z-10">
                  {isEn ? "Receive Harvest & Price Sheets" : "احصل على نشرة الحصاد والأسعار"}
                </h3>
                <p className="text-xs sm:text-sm text-white/80 mb-5 relative z-10">
                  {isEn
                    ? "Monthly crop availability, FOB/CIF quotes, and direct export inquiries."
                    : "تحديثات شهرية بتوفر المحاصيل وعروض الأسعار والتصدير المباشر."}
                </p>

                <form
                  onSubmit={handleNewsletter}
                  className="relative z-10 flex items-center bg-white rounded-full p-1.5 shadow-md mb-4"
                >
                  <input
                    type="email"
                    required
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder={isEn ? "Enter business email" : "أدخل بريدك الإلكتروني"}
                    className="flex-1 bg-transparent px-4 py-2 text-xs sm:text-sm text-[#0F2918] placeholder:text-[#526458] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="px-5 py-2.5 rounded-full bg-[#0F381E] hover:bg-[#5C8D2E] text-white text-xs font-bold transition-colors"
                  >
                    {isEn ? "Subscribe" : "اشترك"}
                  </button>
                </form>

                <Link
                  href="/contact"
                  className="relative z-10 inline-flex items-center gap-2 text-xs font-bold text-[#84CC5C] hover:text-white transition-colors"
                >
                  <span>{isEn ? "Or open full Inquiry Form →" : "أو افتح نموذج الطلب الكامل ←"}</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Video Modal */}
      <AnimatePresence>
        {isVideoModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          >
            <div className="relative w-full max-w-4xl bg-black rounded-3xl overflow-hidden shadow-2xl border border-white/20">
              <button
                onClick={() => setIsVideoModalOpen(false)}
                className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-white/20 hover:bg-[#5C8D2E] text-white flex items-center justify-center transition"
                aria-label="Close Video"
              >
                <FiX className="w-6 h-6" />
              </button>
              <div className="aspect-video w-full bg-black">
                <video
                  src="/assets/images/slider1.mp4"
                  controls
                  autoPlay
                  className="w-full h-full object-contain"
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Image Lightbox */}
      <AnimatePresence>
        {previewImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPreviewImage(null)}
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8 cursor-pointer"
          >
            <div className="relative max-w-4xl max-h-[85vh] rounded-2xl overflow-hidden border border-white/20 shadow-2xl">
              <button
                onClick={() => setPreviewImage(null)}
                className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-black/60 hover:bg-[#5C8D2E] text-white flex items-center justify-center transition"
              >
                <FiX className="w-6 h-6" />
              </button>
              <img
                src={previewImage}
                alt="Botanical Preview"
                className="w-full h-full object-contain max-h-[80vh]"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </Layout>
  );
};

export default Home;
