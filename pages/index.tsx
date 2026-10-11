import { useEffect, useState, useRef } from "react";
import Link from "next/link";
import Layout from "@/components/Layout";
import { motion, AnimatePresence } from "framer-motion";
import { useAppStore } from "@/store";
import { translations } from "@/lib/translations";
import api, { getAssetUrl } from "@/lib/api";
import {
  FiArrowRight,
  FiStar,
  FiPackage,
  FiGlobe,
  FiShield,
  FiTruck,
  FiAward,
  FiChevronDown,
  FiCheck,
  FiPlay,
  FiX,
  FiChevronLeft,
  FiChevronRight,
} from "react-icons/fi";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import { useInView } from "framer-motion";

interface Product {
  id: number;
  name_en: string;
  name_ar: string;
  short_description_en: string;
  short_description_ar: string;
  image: string | null;
  category: { name_en: string; name_ar: string };
}

/* ── Animated counter ──────────────────────────────────────── */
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

/* ── Floating orb for Glassmorphism ────────────────────────── */
function Orb({ className }: { className: string }) {
  return (
    <motion.div
      className={`absolute rounded-full blur-[80px] pointer-events-none ${className}`}
      animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.8, 0.5] }}
      transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
    />
  );
}

/* ── Scroll-triggered reveal ───────────────────────────────── */
function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

const Home = () => {
  const { language } = useAppStore();
  const t = translations[language];
  const page = t.homePage;
  const isEn = language === "en";

  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);
  const [testimonials, setTestimonials] = useState<any[]>([]);
  const [navCategories, setNavCategories] = useState<any[]>([]);
  const [activeCategory, setActiveCategory] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    fetchFeaturedProducts();
    fetchTestimonials();
    fetchCategories();
  }, [language]);

  const fetchCategories = async () => {
    try {
      const res = await api.get("/categories");
      const data = res.data?.data || res.data || [];
      if (Array.isArray(data)) {
        setNavCategories(
          data
            .filter((c: any) => c.is_active !== false)
            .map((c: any) => ({
              id: c.id ?? c._id,
              order: c.order ?? 0,
              slug: c.slug,
              label: isEn ? c.name_en : c.name_ar,
              desc: isEn ? c.description_en : c.description_ar,
            }))
            .sort((a: any, b: any) => a.order - b.order),
        );
      }
    } catch {}
  };

  const fetchTestimonials = async () => {
    try {
      const res = await api.get("/testimonials");
      const data = res.data?.data || res.data || [];
      setTestimonials(Array.isArray(data) ? data : []);
    } catch {
      setTestimonials([]);
    }
  };

  const fetchFeaturedProducts = async () => {
    try {
      const res = await api.get("/products");
      setFeaturedProducts(res.data.data?.slice(0, 6) || []);
    } catch {
      setFeaturedProducts([]);
    }
  };

  const testimonialItems =
    testimonials.length > 0 ? testimonials : page.testimonialsItems;

  const stats = [
    {
      value: 1500,
      suffix: "+",
      label: isEn ? "Projects Completed" : "مشروع منجز",
    },
    {
      value: 250,
      suffix: "+",
      label: isEn ? "Satisfied Clients" : "عميل راضٍ",
    },
    { value: 120, suffix: "+", label: isEn ? "Active Farmers" : "مزارع شريك" },
    { value: 50, suffix: "+", label: isEn ? "Awards Won" : "جائزة تميز" },
  ];

  const features = [
    {
      icon: FiShield,
      title: isEn ? "Certified Quality" : "جودة معتمدة",
      desc: isEn
        ? "ISO, HACCP, Organic, Halal & Kosher tested standards."
        : "معتمدة وفق معايير ISO و HACCP وشهادات العضوية.",
    },
    {
      icon: FiGlobe,
      title: isEn ? "Global Export" : "تصدير عالمي",
      desc: isEn
        ? "Exporting worldwide with full phytosanitary documentation."
        : "تصدير حول العالم مع توثيق صحي كامل.",
    },
    {
      icon: FiPackage,
      title: isEn ? "Custom Packaging" : "تغليف مخصص",
      desc: isEn
        ? "From retail pouches to container bulk bales."
        : "من عبوات التجزئة إلى بالات وحاويات التصدير.",
    },
    {
      icon: FiTruck,
      title: isEn ? "Safe Logistics" : "لوجستيات سريعة",
      desc: isEn
        ? "On-time delivery and reliable sea/air freight routing."
        : "تسليم موثوق وشحن جوي وبحري في الموعد.",
    },
  ];

  /* ── Hero Slider Data (matching Themex 4-slide legacy) ────── */
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);
  const [isAutoplayPaused, setIsAutoplayPaused] = useState(false);

  const heroSlides = [
    {
      id: "organic-herbs",
      type: "video",
      videoSrc: "/assets/images/slider1.mp4",
      imageSrc: "/assets/images/slider2.jpeg",
      badge_en: "Pure Organic Egyptian Harvest • ISO 22000 Certified",
      badge_ar: "محصول مصري عضوي نقي • معتمد ISO 22000",
      title_en: "Pure",
      title_highlight_en: "Organic Herbs",
      subtitle_en: "Natural Goodness in Every Leaf",
      title_ar: "أعشاب ونباتات",
      title_highlight_ar: "عضوية نقية",
      subtitle_ar: "جودة طبيعية وأصالة في كل ورقة",
      desc_en: "Discover the natural richness of organic herbs with Kingdom Spices & Herbs. Our collection is rich in aroma, taste, and medicinal properties, carefully grown in fertile Nile soil under the sun and steam-sterilized for global export.",
      desc_ar: "اكتشف النقاء والأصالة مع أجود محاصيل الأعشاب المصرية المجففة من كينجدوم. مزروعة في أخصب أراضي وادي النيل، ومعقمة بالبخار وفق أدق المعايير الدولية لتلبية احتياجات كبرى مصانع الأغذية والشاي حول العالم.",
      btnPrimary_en: "Contact Us",
      btnPrimary_ar: "تواصل معنا",
      btnPrimaryHref: "/contact",
      tabNumber: "01",
      tabTitle_en: "Pure Organic",
      tabTitle_ar: "أعشاب عضوية",
    },
    {
      id: "farming-with-care",
      type: "image",
      videoSrc: null,
      imageSrc: "/assets/images/slider2.jpeg",
      badge_en: "Sustainable Agriculture & Certified Traceability",
      badge_ar: "ممارسات زراعية مستدامة وتتبع كامل للمزارع",
      title_en: "Farming",
      title_highlight_en: "with Care",
      subtitle_en: "Sustainable Agriculture Practices & Local Partnerships",
      title_ar: "زراعة نقية",
      title_highlight_ar: "بعناية فائقة",
      subtitle_ar: "ممارسات زراعية مستدامة وشراكة حقيقية مع المزارعين",
      desc_en: "We believe farming is an art and a science. That's why we empower local Egyptian farmers with eco-friendly techniques that preserve soil vitality while producing crops of exceptional aroma, purity, and medicinal potency.",
      desc_ar: "نؤمن بأن الزراعة فن وعلم متكامل. نعمل جنباً إلى جنب مع المزارعين المحليين لتقديم أفضل أساليب الزراعة الحيوية التي تحافظ على توازن التربة وتضمن محاصيل ذات خصائص طبية وعطرية فائقة.",
      btnPrimary_en: "Learn More",
      btnPrimary_ar: "تعرف على مزارعنا",
      btnPrimaryHref: "/about",
      tabNumber: "02",
      tabTitle_en: "Farming Care",
      tabTitle_ar: "زراعة مستدامة",
    },
    {
      id: "global-export",
      type: "image",
      videoSrc: null,
      imageSrc: "/assets/images/slider3.jpeg",
      badge_en: "Worldwide Logistics & Custom Packaging",
      badge_ar: "لوجستيات عالمية وحلول تغليف وتصدير متكاملة",
      title_en: "Global",
      title_highlight_en: "Export Leader",
      subtitle_en: "From Nile Delta Fields to Your Global Shelves",
      title_ar: "ريادة عالمية",
      title_highlight_ar: "في التصدير",
      subtitle_ar: "من حقول وادي النيل الخصبة إلى رفوف العالم",
      desc_en: "From our fertile fields to your shelves — we export premium herbs and spices worldwide with efficiency and trust. Our customized bulk and retail packaging solutions keep freshness and essential oils intact until delivery.",
      desc_ar: "من مزارعنا إلى مستودعاتك ومصانعك مباشرة — تصدير معتمد لجميع أنحاء العالم مع تتبع دقيق للدفعات، وتغليف محكم يحفظ الزيوت العطرية والنضارة الكاملة حتى وصول الشحنة لأي ميناء حول العالم.",
      btnPrimary_en: "Export Services",
      btnPrimary_ar: "خدمات التصدير",
      btnPrimaryHref: "/export",
      tabNumber: "03",
      tabTitle_en: "Global Export",
      tabTitle_ar: "تصدير عالمي",
    },
    {
      id: "greener-future",
      type: "image",
      videoSrc: null,
      imageSrc: "/assets/images/slider4.jpeg",
      badge_en: "Planet-First & Zero-Waste Supply Chain",
      badge_ar: "فلسفة بيئية مسؤولة وحماية استدامة الكوكب",
      title_en: "For a",
      title_highlight_en: "Greener Future",
      subtitle_en: "Sustainable Practices for Our Planet",
      title_ar: "من أجل مستقبل",
      title_highlight_ar: "أكثر خضاراً",
      subtitle_ar: "ممارسات بيئية مستدامة تحافظ على كوكب الأرض",
      desc_en: "We care for the Earth as deeply as we care for our botanicals. Our planet-first philosophy means zero harmful waste, solar-assisted drying, organic natural fertilizers, and sustainable farming practices that restore balance to nature.",
      desc_ar: "نهتم بالأرض بقدر اهتمامنا بنقاء منتجاتنا. نلتزم بفلسفة صديقة للبيئة تشمل التسميد الحيوي، والتجفيف الشمسي المتقدم، وترشيد الموارد لنعيد التوازن الطبيعي لأرضنا المعطاء.",
      btnPrimary_en: "Discover Impact",
      btnPrimary_ar: "رؤيتنا البيئية",
      btnPrimaryHref: "/about",
      tabNumber: "04",
      tabTitle_en: "Greener Future",
      tabTitle_ar: "مستقبل أخضر",
    },
  ];

  useEffect(() => {
    if (isAutoplayPaused) return;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 6500);
    return () => clearInterval(timer);
  }, [isAutoplayPaused, heroSlides.length]);

  return (
    <Layout title={t.home.heroTitle}>
      {/* ══════════════════════════════════════════════════════
          §1  HERO — Themex Cinematic Nile Botanical Showcase Slider
      ════════════════════════════════════════════════════ */}
      <section
        onMouseEnter={() => setIsAutoplayPaused(true)}
        onMouseLeave={() => setIsAutoplayPaused(false)}
        className={`relative min-h-[92vh] lg:min-h-screen flex items-center overflow-hidden bg-[#06150d] text-white pt-24 pb-28 lg:pt-28 lg:pb-32 ${isEn ? "" : "rtl"}`}
      >
        {/* Background Media Showcase */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          {heroSlides.map((slide, index) => {
            const isActive = index === currentSlide;
            return (
              <div
                key={slide.id}
                className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                  isActive ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
                }`}
              >
                {slide.type === "video" ? (
                  <video
                    autoPlay
                    muted
                    loop
                    playsInline
                    poster={slide.imageSrc}
                    className="w-full h-full object-cover scale-105 filter brightness-[0.72] contrast-[1.1]"
                  >
                    <source src={slide.videoSrc!} type="video/mp4" />
                  </video>
                ) : (
                  <motion.img
                    src={slide.imageSrc}
                    alt={isEn ? slide.title_en : slide.title_ar}
                    className="w-full h-full object-cover filter brightness-[0.7] contrast-[1.08]"
                    animate={isActive ? { scale: [1, 1.08] } : { scale: 1 }}
                    transition={{ duration: 7, ease: "easeOut" }}
                  />
                )}
              </div>
            );
          })}

          {/* Luxury Botanical Multi-stop Gradient Overlays */}
          <div
            className={`absolute inset-0 z-10 pointer-events-none bg-gradient-to-r ${
              isEn
                ? "from-[#031108]/95 via-[#06190f]/75 to-[#041209]/40"
                : "from-[#041209]/40 via-[#06190f]/75 to-[#031108]/95"
            }`}
          />
          <div className="absolute inset-0 z-10 pointer-events-none bg-gradient-to-t from-[#06150d] via-transparent to-[#031108]/70" />
          <div className="absolute inset-0 z-10 pointer-events-none bg-[radial-gradient(ellipse_at_center,_transparent_0%,_rgba(0,0,0,0.4)_100%)]" />
        </div>

        {/* Ambient Glow Orbs */}
        <div className="absolute top-1/4 left-10 w-96 h-96 bg-[#8dc63f]/15 rounded-full blur-[140px] pointer-events-none z-10" />
        <div className="absolute bottom-20 right-10 w-[500px] h-[500px] bg-secondary/10 rounded-full blur-[160px] pointer-events-none z-10" />

        {/* Slide Content Layer */}
        <div className="relative z-20 max-w-[1240px] mx-auto px-6 lg:px-12 w-full">
          <div className="max-w-3xl">
            <AnimatePresence mode="wait">
              {(() => {
                const active = heroSlides[currentSlide];
                return (
                  <motion.div
                    key={active.id}
                    initial={{ opacity: 0, y: 25 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    className="flex flex-col items-start text-left rtl:text-right"
                  >
                    {/* Pre-title Badge Pill */}
                    <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-white/10 dark:bg-white/5 backdrop-blur-md border border-white/20 shadow-xl mb-6">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#8dc63f] animate-pulse" />
                      <span className="font-label-sm text-[11px] sm:text-[12px] tracking-wider text-white uppercase font-bold">
                        {isEn ? active.badge_en : active.badge_ar}
                      </span>
                    </div>

                    {/* Commanding Multi-line Headline */}
                    <h1 className="font-headline-lg text-4xl sm:text-6xl lg:text-[72px] font-extrabold text-white leading-[1.08] tracking-tight mb-4">
                      {isEn ? active.title_en : active.title_ar}{" "}
                      <span className="text-[#8dc63f] bg-gradient-to-r from-[#9ee045] via-[#8dc63f] to-[#7ab62f] bg-clip-text text-transparent">
                        {isEn ? active.title_highlight_en : active.title_highlight_ar}
                      </span>
                    </h1>

                    {/* Poetic Subtitle */}
                    <h2 className="text-xl sm:text-2xl font-serif italic text-amber-200/90 font-medium mb-6">
                      {isEn ? active.subtitle_en : active.subtitle_ar}
                    </h2>

                    {/* Rich Narrative Description */}
                    <p className="font-body-lg text-base sm:text-lg text-white/85 leading-relaxed max-w-2xl mb-8">
                      {isEn ? active.desc_en : active.desc_ar}
                    </p>

                    {/* Action Buttons */}
                    <div className="flex flex-wrap items-center gap-4 w-full sm:w-auto mb-10">
                      <Link
                        href={active.btnPrimaryHref}
                        className="group inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-[#8dc63f] hover:bg-[#7ab62f] text-gray-900 font-bold text-xs sm:text-sm uppercase tracking-wider transition-all duration-300 shadow-xl shadow-[#8dc63f]/25 hover:scale-105 w-full sm:w-auto"
                      >
                        <span>{isEn ? active.btnPrimary_en : active.btnPrimary_ar}</span>
                        <FiArrowRight
                          className={`w-4 h-4 transition-transform group-hover:translate-x-1 ${
                            isEn ? "" : "rotate-180 group-hover:-translate-x-1"
                          }`}
                        />
                      </Link>

                      {/* Video Trigger */}
                      <button
                        onClick={() => setIsVideoModalOpen(true)}
                        className="group inline-flex items-center justify-center gap-3 px-7 py-4 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold text-xs sm:text-sm uppercase tracking-wider backdrop-blur-md transition-all duration-300 shadow-lg w-full sm:w-auto"
                      >
                        <span className="w-6 h-6 rounded-full bg-[#8dc63f] text-gray-900 flex items-center justify-center group-hover:scale-110 transition-transform">
                          <FiPlay className="w-3 h-3 fill-current ml-0.5" />
                        </span>
                        <span>{isEn ? "Watch Video" : "شاهد الفيديو"}</span>
                      </button>

                      <Link
                        href="/products"
                        className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-white/80 hover:text-[#8dc63f] transition-colors py-3 px-4"
                      >
                        <span>{isEn ? "Explore Products →" : "تصفح المنتجات ←"}</span>
                      </Link>
                    </div>

                    {/* Micro Trust Strip */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-white/15 w-full text-left rtl:text-right">
                      <div className="flex items-center gap-2.5">
                        <span className="text-[#8dc63f] text-base">🌿</span>
                        <div className="text-[11px] font-bold text-white uppercase tracking-wider">
                          {isEn ? "100% Organic" : "عضوي 100%"}
                        </div>
                      </div>
                      <div className="flex items-center gap-2.5">
                        <span className="text-[#8dc63f] text-base">📜</span>
                        <div className="text-[11px] font-bold text-white uppercase tracking-wider">
                          {isEn ? "ISO 22000" : "معتمد ISO 22000"}
                        </div>
                      </div>
                      <div className="flex items-center gap-2.5">
                        <span className="text-[#8dc63f] text-base">🌍</span>
                        <div className="text-[11px] font-bold text-white uppercase tracking-wider">
                          {isEn ? "50+ Countries" : "تصدير لـ 50+ دولة"}
                        </div>
                      </div>
                      <div className="flex items-center gap-2.5">
                        <span className="text-[#8dc63f] text-base">⚡</span>
                        <div className="text-[11px] font-bold text-white uppercase tracking-wider">
                          {isEn ? "48h Samples" : "عينات خلال 48 س"}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })()}
            </AnimatePresence>
          </div>
        </div>

        {/* Interactive Bottom Slide Navigator */}
        <div className="absolute bottom-6 left-0 right-0 z-20 px-6 lg:px-12 pointer-events-auto">
          <div className="max-w-[1240px] mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
            {/* 4 Interactive Slide Tabs with Progress Line */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-4 w-full md:w-auto">
              {heroSlides.map((slide, idx) => {
                const isActive = idx === currentSlide;
                return (
                  <button
                    key={slide.id}
                    onClick={() => setCurrentSlide(idx)}
                    className={`group relative text-left rtl:text-right p-3 rounded-2xl border transition-all duration-300 overflow-hidden ${
                      isActive
                        ? "bg-white/20 border-white/40 shadow-xl"
                        : "bg-black/30 hover:bg-white/10 border-white/10 text-white/70"
                    }`}
                  >
                    {isActive && !isAutoplayPaused && (
                      <motion.div
                        className="absolute bottom-0 left-0 right-0 h-1 bg-[#8dc63f]"
                        initial={{ width: "0%" }}
                        animate={{ width: "100%" }}
                        transition={{ duration: 6.5, ease: "linear" }}
                      />
                    )}
                    <div className="flex items-center gap-2 mb-1">
                      <span className={`text-[10px] font-extrabold uppercase tracking-widest ${isActive ? "text-[#8dc63f]" : "text-white/50"}`}>
                        {slide.tabNumber}
                      </span>
                      <span className="text-xs font-bold text-white line-clamp-1">
                        {isEn ? slide.tabTitle_en : slide.tabTitle_ar}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Prev / Next Controls */}
            <div className="hidden md:flex items-center gap-3">
              <button
                onClick={() => setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length)}
                aria-label="Previous Slide"
                className="w-11 h-11 rounded-full bg-white/10 hover:bg-[#8dc63f] hover:text-gray-950 border border-white/20 flex items-center justify-center text-white backdrop-blur-md transition-all duration-300"
              >
                <FiChevronLeft className={`w-5 h-5 ${isEn ? "" : "rotate-180"}`} />
              </button>
              <button
                onClick={() => setCurrentSlide((prev) => (prev + 1) % heroSlides.length)}
                aria-label="Next Slide"
                className="w-11 h-11 rounded-full bg-white/10 hover:bg-[#8dc63f] hover:text-gray-950 border border-white/20 flex items-center justify-center text-white backdrop-blur-md transition-all duration-300"
              >
                <FiChevronRight className={`w-5 h-5 ${isEn ? "" : "rotate-180"}`} />
              </button>
            </div>
          </div>
        </div>

        {/* Video Popup Modal */}
        <AnimatePresence>
          {isVideoModalOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-xl p-4 sm:p-8"
              onClick={() => setIsVideoModalOpen(false)}
            >
              <motion.div
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                className="relative w-full max-w-4xl bg-black rounded-3xl overflow-hidden shadow-2xl border border-white/20"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex items-center justify-between p-4 bg-[#06150d] border-b border-white/10 text-white">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-[#8dc63f] animate-pulse" />
                    <span className="font-bold text-sm">
                      {isEn ? "Kingdom Spices & Herbs — Nile Harvest Film" : "كينجدوم للأعشاب والبهارات — فيلم الحصاد الطبيعي"}
                    </span>
                  </div>
                  <button
                    onClick={() => setIsVideoModalOpen(false)}
                    className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
                  >
                    <FiX className="w-5 h-5" />
                  </button>
                </div>
                <div className="relative aspect-video bg-black">
                  <video
                    controls
                    autoPlay
                    className="w-full h-full object-cover"
                    src="/assets/images/slider1.mp4"
                  />
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>


      {/* ══════════════════════════════════════════════════════
          §1.5 THEMEX SIGNATURE 3 FEATURE CARDS
      ════════════════════════════════════════════════════ */}
      {page.featureCards && page.featureCards.length > 0 && (
        <section
          className={`relative w-full -mt-16 z-20 px-6 lg:px-12 ${isEn ? "" : "rtl"}`}
        >
          <div className="max-w-[1240px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
            {page.featureCards.map((feat: any, idx: number) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="p-8 rounded-3xl bg-white/85 dark:bg-[#19231c]/90 backdrop-blur-2xl border border-white/40 dark:border-white/10 shadow-2xl hover:-translate-y-2 transition-all duration-300"
              >
                <div className="w-14 h-14 rounded-2xl bg-secondary/15 flex items-center justify-center text-secondary mb-6 font-bold text-2xl">
                  {idx === 0 ? "🌿" : idx === 1 ? "🔬" : "📜"}
                </div>
                <h3 className="font-headline-sm text-[22px] font-bold text-primary mb-3">
                  {feat.title}
                </h3>
                <p className="font-body-md text-[15px] text-on-surface-variant leading-relaxed">
                  {feat.description}
                </p>
              </motion.div>
            ))}
          </div>
        </section>
      )}

      {/* ══════════════════════════════════════════════════════
          §2  STATS BAR — Themex 1500+ Projects Completed Counter
      ════════════════════════════════════════════════════ */}
      <section className="relative w-full bg-background overflow-hidden border-b border-outline-variant/30 pt-16">
        <Orb className="w-[800px] h-[800px] bg-secondary/5 dark:bg-secondary/10 -top-[400px] left-1/2 -translate-x-1/2" />

        <div className="max-w-[1240px] mx-auto px-6 lg:px-12 py-12 relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((s, i) => (
              <Reveal key={i} delay={i * 0.1}>
                <div className="px-6 py-8 rounded-3xl bg-white/60 dark:bg-white/5 backdrop-blur-xl border border-white/40 dark:border-white/10 shadow-lg text-center hover:-translate-y-1 transition-transform duration-300">
                  <div className="font-headline-lg text-[40px] font-bold text-primary mb-2">
                    <CountUp target={s.value} suffix={s.suffix} />
                  </div>
                  <div className="font-label-sm text-[11px] text-on-surface-variant uppercase tracking-widest font-bold">
                    {s.label}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          §2.5 THEMEX SIGNATURE 2 SERVICE CARDS
      ════════════════════════════════════════════════════ */}
      {page.serviceCards && page.serviceCards.length > 0 && (
        <section
          className={`relative w-full py-20 bg-surface-container/50 overflow-hidden ${isEn ? "" : "rtl"}`}
        >
          <div className="max-w-[1240px] mx-auto px-6 lg:px-12 relative z-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {page.serviceCards.map((srv: any, idx: number) => (
                <Reveal key={idx} delay={idx * 0.1}>
                  <div className="p-10 rounded-3xl bg-white/70 dark:bg-white/5 backdrop-blur-2xl border border-white/40 dark:border-white/10 shadow-lg flex flex-col md:flex-row gap-6 items-start">
                    <div className="w-16 h-16 rounded-2xl bg-secondary/15 flex items-center justify-center shrink-0 text-3xl">
                      {idx === 0 ? "🍵" : "⚙️"}
                    </div>
                    <div>
                      <h3 className="font-headline-sm text-[24px] font-bold text-primary mb-3">
                        {srv.title}
                      </h3>
                      <p className="font-body-md text-[16px] text-on-surface-variant leading-relaxed">
                        {srv.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ══════════════════════════════════════════════════════
          §3  CATEGORIES — Glassmorphic Grid
      ════════════════════════════════════════════════════ */}
      <section
        className={`relative w-full py-28 lg:py-40 overflow-hidden bg-background ${isEn ? "" : "rtl"}`}
      >
        <Orb className="w-[600px] h-[600px] bg-secondary/10 dark:bg-secondary/15 -bottom-40 -right-40" />
        <Orb className="w-[500px] h-[500px] bg-primary/5 dark:bg-primary/10 top-20 -left-40" />

        <div className="max-w-[1240px] mx-auto px-6 lg:px-12 relative z-10">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <div>
              <span className="inline-flex items-center gap-2 font-label-sm text-[11px] tracking-widest text-secondary uppercase mb-4 font-bold">
                <span className="w-5 h-px bg-secondary inline-block" />
                {page.featuredBadge}
              </span>
              <h2 className="font-headline-lg text-[44px] md:text-[56px] font-bold text-primary tracking-tight leading-none">
                {t.products.title}
              </h2>
            </div>
            <Link
              href="/products"
              className="group inline-flex items-center gap-2 font-label-sm text-[12px] font-bold text-secondary hover:text-primary uppercase tracking-widest transition-colors shrink-0"
            >
              {isEn ? "View All Categories" : "عرض جميع الفئات"}
              <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </Reveal>

          {navCategories.length > 0 && (
            <>
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeCategory}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.4 }}
                  className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
                >
                  {navCategories.slice(0, 6).map((cat, i) => (
                    <Link
                      key={cat.id}
                      href={`/products?category=${cat.id}`}
                      className={`group relative rounded-3xl overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl ${
                        i === activeCategory
                          ? "border border-secondary/50 shadow-xl"
                          : "border border-white/40 dark:border-white/10 hover:border-secondary/30"
                      }`}
                    >
                      <div className="p-8 h-full flex flex-col bg-white/60 dark:bg-white/5 backdrop-blur-2xl relative z-10">
                        <div className="flex items-start justify-between mb-8">
                          <div
                            className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-colors shadow-sm ${
                              i === activeCategory
                                ? "bg-secondary text-white"
                                : "bg-white/80 dark:bg-white/10 text-secondary"
                            }`}
                          >
                            <FiPackage className="w-6 h-6" />
                          </div>
                          <span className="font-data-tabular text-[13px] text-outline font-bold opacity-50">
                            {String(i + 1).padStart(2, "0")}
                          </span>
                        </div>
                        <h3
                          className={`font-headline-md text-[26px] font-bold mb-4 transition-colors ${
                            i === activeCategory
                              ? "text-secondary"
                              : "text-primary group-hover:text-secondary"
                          }`}
                        >
                          {cat.label}
                        </h3>
                        <p className="font-body-md text-[15px] text-on-surface-variant leading-relaxed flex-1 line-clamp-3">
                          {cat.desc ||
                            (isEn
                              ? "Premium grade, export-certified botanical ingredients."
                              : "مكونات نباتية متميزة معتمدة للتصدير.")}
                        </p>
                        <div className="mt-8 flex items-center gap-2 font-label-sm text-[12px] font-bold text-secondary uppercase tracking-widest">
                          {isEn ? "Explore" : "استكشف"}
                          <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
                        </div>
                      </div>
                    </Link>
                  ))}
                </motion.div>
              </AnimatePresence>
            </>
          )}
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          §3.5  FEATURED PRODUCTS — Live API Data Showcase
      ════════════════════════════════════════════════════ */}
      {featuredProducts.length > 0 && (
        <section
          className={`relative w-full py-24 bg-surface-container/40 border-y border-outline-variant/30 ${isEn ? "" : "rtl"}`}
        >
          <div className="max-w-[1240px] mx-auto px-6 lg:px-12 relative z-10">
            <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
              <div>
                <span className="inline-flex items-center gap-2 font-label-sm text-[11px] tracking-widest text-secondary uppercase mb-3 font-bold">
                  <span className="w-5 h-px bg-secondary inline-block" />
                  {isEn
                    ? "Handpicked Botanical Selections"
                    : "مختارات نباتية مميزة"}
                </span>
                <h2 className="font-headline-lg text-[36px] md:text-[46px] font-bold text-primary tracking-tight">
                  {isEn ? "Featured Organic Products" : "منتجات عضوية مميزة"}
                </h2>
              </div>
              <Link
                href="/products"
                className="inline-flex items-center gap-2 font-label-sm text-[12px] font-bold text-secondary hover:text-primary uppercase tracking-widest transition-colors"
              >
                {isEn ? "View All Products" : "عرض جميع المنتجات"}
                <FiArrowRight />
              </Link>
            </Reveal>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredProducts.map((prod: any, idx: number) => {
                const prodName = isEn
                  ? prod.name_en || prod.name
                  : prod.name_ar || prod.name || prod.name_en;
                const prodDesc = isEn
                  ? prod.short_description_en || prod.description
                  : prod.short_description_ar ||
                    prod.description ||
                    prod.short_description_en;
                return (
                  <Reveal key={prod._id || prod.id || idx} delay={idx * 0.08}>
                    <div className="group rounded-[32px] overflow-hidden bg-white/70 dark:bg-white/5 backdrop-blur-xl border border-white/50 dark:border-white/10 shadow-lg hover:shadow-2xl hover:border-secondary/40 transition-all duration-300 flex flex-col h-full">
                      <div className="relative aspect-[4/3] overflow-hidden bg-surface-dim">
                        {prod.image ? (
                          <img
                            src={getAssetUrl(prod.image)}
                            alt={prodName}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-outline">
                            <FiPackage className="w-12 h-12" />
                          </div>
                        )}
                        <span className="absolute top-4 right-4 px-3.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-primary/85 backdrop-blur-md text-white shadow-md">
                          {prod.category?.name_en ||
                            prod.category?.name ||
                            "Organic"}
                        </span>
                      </div>
                      <div className="p-7 flex flex-col flex-1">
                        <h3 className="font-headline-sm text-[22px] font-bold text-primary mb-2 group-hover:text-secondary transition-colors">
                          {prodName}
                        </h3>
                        <p className="font-body-sm text-[14px] text-on-surface-variant line-clamp-2 leading-relaxed mb-6 flex-1">
                          {prodDesc}
                        </p>
                        <Link
                          href={`/products/${prod._id || prod.id}`}
                          className="inline-flex items-center justify-between w-full pt-4 border-t border-outline-variant/30 text-secondary font-bold text-[13px] uppercase tracking-wider group-hover:text-primary transition-colors"
                        >
                          <span>
                            {isEn ? "Product Details" : "تفاصيل المنتج"}
                          </span>
                          <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
                        </Link>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* ══════════════════════════════════════════════════════
          §4  WHY CHOOSE US — Themex Core Pillars Panel
      ════════════════════════════════════════════════════ */}
      <section
        className={`relative w-full py-28 lg:py-40 overflow-hidden bg-surface-container ${isEn ? "" : "rtl"}`}
      >
        <Orb className="w-[500px] h-[500px] bg-secondary/15 top-0 right-0" />
        <Orb className="w-[400px] h-[400px] bg-primary/10 bottom-0 left-0" />

        <div className="max-w-[1240px] mx-auto px-6 lg:px-12 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            <Reveal>
              <span className="inline-flex items-center gap-2 font-label-sm text-[11px] tracking-widest text-secondary uppercase mb-6 font-bold">
                <span className="w-5 h-px bg-secondary inline-block" />
                {(page as any).corePillarsTagline ||
                  (page as any).formulaBadge ||
                  (isEn ? "Global Export Leader" : "رائد التصدير الزراعي")}
              </span>
              <h2 className="font-headline-lg text-[44px] md:text-[56px] font-bold text-primary tracking-tight mb-8 leading-none">
                {t.home.whyChooseUs}
              </h2>
              <p className="font-body-lg text-[18px] text-on-surface-variant leading-relaxed mb-10">
                {page.formulaDescription}
              </p>

              <div className="space-y-4">
                {page.progressItems.map((item: any, idx: number) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1, duration: 0.5 }}
                    className="flex gap-5 items-start p-6 rounded-3xl bg-white/50 dark:bg-white/5 backdrop-blur-xl border border-white/40 dark:border-white/10 hover:border-secondary/40 transition-all duration-300 shadow-sm"
                  >
                    <div className="w-12 h-12 rounded-2xl bg-secondary/10 flex items-center justify-center shrink-0">
                      <FiCheck className="w-5 h-5 text-secondary" />
                    </div>
                    <div>
                      <h3 className="font-headline-sm text-[18px] font-bold text-primary mb-2">
                        {item.title}
                      </h3>
                      <p className="font-body-sm text-[14px] text-on-surface-variant leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="relative">
                <div className="rounded-[40px] overflow-hidden aspect-[4/5] relative shadow-2xl border border-white/20 dark:border-white/10">
                  <img
                    src="/assets/images/about.jpg"
                    alt="Our Quality"
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = "/images/lab.jpg";
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent" />
                </div>

                <motion.div
                  className="absolute -bottom-8 -left-8 rounded-3xl p-6 shadow-2xl bg-white/80 dark:bg-[#19231c]/90 backdrop-blur-2xl border border-white/50 dark:border-white/10 max-w-[220px]"
                  animate={{ y: [0, -10, 0] }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                >
                  <FiAward className="w-10 h-10 text-secondary mb-4 drop-shadow-md" />
                  <div className="font-headline-sm text-[22px] font-bold text-primary uppercase tracking-wider mb-1">
                    ISO 22000
                  </div>
                  <div className="font-body-sm text-[13px] text-on-surface-variant leading-tight">
                    HACCP & Organic Certified for global supply.
                  </div>
                </motion.div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          §5  HOW WE WORK — Glass Cards
      ════════════════════════════════════════════════════ */}
      <section
        className={`relative w-full py-28 lg:py-40 overflow-hidden bg-background ${isEn ? "" : "rtl"}`}
      >
        <Orb className="w-[600px] h-[600px] bg-secondary/15 -top-48 left-1/2 -translate-x-1/2" />

        <div className="max-w-[1240px] mx-auto px-6 lg:px-12 relative z-10">
          <Reveal className="text-center mb-20">
            <span className="inline-flex items-center gap-2 font-label-sm text-[11px] tracking-widest text-secondary uppercase mb-4 font-bold">
              <span className="w-5 h-px bg-secondary inline-block" />
              {isEn ? "Our Global Advantages" : "مزايانا العالمية"}
            </span>
            <h2 className="font-headline-lg text-[44px] md:text-[56px] font-bold text-primary tracking-tight mb-4">
              {isEn ? "How We Work" : "كيف نعمل"}
            </h2>
            <p className="font-body-lg text-[18px] text-on-surface-variant max-w-xl mx-auto">
              {isEn
                ? "Every shipment meets rigorous international export specifications."
                : "كل شحنة تلبي المواصفات الصارمة للتصدير الدولي."}
            </p>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feat, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <motion.div
                  whileHover={{ y: -8, scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                  className="rounded-[32px] p-8 h-full bg-white/60 dark:bg-white/5 backdrop-blur-2xl border border-white/40 dark:border-white/10 hover:border-secondary/40 shadow-lg hover:shadow-2xl transition-all duration-300"
                >
                  <div className="w-16 h-16 rounded-2xl bg-secondary/15 flex items-center justify-center mb-8 shadow-inner">
                    <feat.icon className="w-7 h-7 text-secondary" />
                  </div>
                  <h3 className="font-headline-sm text-[22px] font-bold text-primary mb-3">
                    {feat.title}
                  </h3>
                  <p className="font-body-sm text-[15px] text-on-surface-variant leading-relaxed">
                    {feat.desc}
                  </p>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          §6  TESTIMONIALS
      ════════════════════════════════════════════════════ */}
      {testimonialItems.length > 0 && (
        <section
          className={`relative w-full py-28 lg:py-40 overflow-hidden bg-surface-container ${isEn ? "" : "rtl"}`}
        >
          <Orb className="w-[500px] h-[500px] bg-secondary/10 -bottom-40 -left-40" />

          <div className="max-w-[900px] mx-auto px-6 text-center relative z-10">
            <Reveal>
              <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-secondary/10 border border-secondary/20 mb-8 backdrop-blur-sm">
                <FiStar className="w-4 h-4 text-secondary" />
                <span className="font-label-sm text-[11px] font-bold tracking-widest text-secondary uppercase">
                  {page.testimonialsBadge}
                </span>
              </div>
              <h2 className="font-headline-lg text-[44px] md:text-[56px] font-bold text-primary tracking-tight mb-16">
                {page.testimonialsTitle}
              </h2>
            </Reveal>

            <Reveal delay={0.1}>
              <Swiper
                modules={[Autoplay, Pagination]}
                spaceBetween={30}
                slidesPerView={1}
                loop
                autoplay={{ delay: 6000, disableOnInteraction: false }}
                pagination={{
                  clickable: true,
                  bulletClass:
                    "swiper-pagination-bullet !w-2 !h-2 !bg-outline !opacity-40 !rounded-full transition-all",
                  bulletActiveClass: "!bg-secondary !opacity-100 !w-6",
                }}
                className="pb-16"
              >
                {testimonialItems.map((item: any, idx: number) => (
                  <SwiperSlide key={idx}>
                    <div className="rounded-[40px] bg-white/60 dark:bg-white/5 backdrop-blur-2xl border border-white/50 dark:border-white/10 p-10 lg:p-16 text-left shadow-2xl">
                      <div className="text-[60px] text-secondary/30 font-serif leading-none mb-6">
                        "
                      </div>
                      <p className="font-headline-sm text-[22px] md:text-[28px] leading-relaxed text-primary font-medium mb-10">
                        {item?.text_en
                          ? isEn
                            ? item.text_en
                            : item.text_ar
                          : item?.text}
                      </p>
                      <div className="flex items-center gap-5 border-t border-outline-variant/30 pt-8">
                        <div className="w-14 h-14 rounded-full bg-gradient-to-br from-secondary to-secondary-container flex items-center justify-center font-bold text-white text-xl shadow-lg">
                          {item?.name?.charAt(0)}
                        </div>
                        <div>
                          <div className="font-label-sm text-[15px] font-bold text-primary mb-1">
                            {item?.name}
                          </div>
                          <div className="font-body-sm text-[13px] text-on-surface-variant uppercase tracking-wider">
                            {item?.role}
                          </div>
                        </div>
                      </div>
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
            </Reveal>
          </div>
        </section>
      )}

      {/* ══════════════════════════════════════════════════════
          §6.5 FAQ ACCORDION (Themex Garden FAQ)
      ════════════════════════════════════════════════════ */}
      {page.faqs && page.faqs.length > 0 && (
        <section
          className={`relative w-full py-28 lg:py-36 overflow-hidden bg-background ${isEn ? "" : "rtl"}`}
        >
          <Orb className="w-[500px] h-[500px] bg-secondary/10 top-0 right-0" />
          <div className="max-w-[960px] mx-auto px-6 relative z-10">
            <Reveal className="text-center mb-16">
              <span className="inline-flex items-center gap-2 font-label-sm text-[11px] tracking-widest text-secondary uppercase mb-4 font-bold">
                <span className="w-5 h-px bg-secondary inline-block" />
                {page.faqBadge || (isEn ? "Trade FAQ" : "الأسئلة الشائعة")}
              </span>
              <h2 className="font-headline-lg text-[40px] md:text-[52px] font-bold text-primary tracking-tight mb-4">
                {page.faqTitle ||
                  (isEn ? "Frequently Asked Questions" : "الأسئلة المتداولة")}
              </h2>
              <p className="font-body-lg text-[17px] text-on-surface-variant max-w-xl mx-auto">
                {page.faqDescription}
              </p>
            </Reveal>

            <div className="space-y-4">
              {page.faqs.map((faq: any, idx: number) => {
                const isOpen = openFaq === idx;
                return (
                  <Reveal key={idx} delay={idx * 0.05}>
                    <div className="rounded-3xl bg-white/70 dark:bg-white/5 backdrop-blur-xl border border-white/40 dark:border-white/10 overflow-hidden shadow-sm transition-all duration-300">
                      <button
                        onClick={() => setOpenFaq(isOpen ? null : idx)}
                        className="w-full p-6 text-left flex items-center justify-between gap-4 font-headline-sm text-[18px] md:text-[20px] font-bold text-primary hover:text-secondary transition-colors"
                      >
                        <span className="flex items-center gap-3">
                          <span className="text-secondary/60 text-sm font-data-tabular">
                            0{idx + 1}.
                          </span>
                          {faq.question}
                        </span>
                        <motion.div
                          animate={{ rotate: isOpen ? 180 : 0 }}
                          transition={{ duration: 0.3 }}
                          className="w-8 h-8 rounded-full bg-secondary/10 flex items-center justify-center shrink-0 text-secondary"
                        >
                          <FiChevronDown className="w-5 h-5" />
                        </motion.div>
                      </button>
                      <AnimatePresence>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3 }}
                            className="px-6 pb-6 pt-2 font-body-md text-[15px] text-on-surface-variant leading-relaxed border-t border-outline-variant/20"
                          >
                            {faq.answer}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* ══════════════════════════════════════════════════════
          §7  CTA — Clean Glassmorphism
      ════════════════════════════════════════════════════ */}
      <section
        className={`relative overflow-hidden py-28 lg:py-40 bg-surface-container border-t border-outline-variant/30 ${isEn ? "" : "rtl"}`}
      >
        <Orb className="w-[600px] h-[600px] bg-secondary/10 -top-40 -right-40" />
        <Orb className="w-[400px] h-[400px] bg-primary/5 -bottom-20 left-0" />

        <div className="max-w-[1000px] mx-auto px-6 text-center relative z-10">
          <Reveal>
            <div className="rounded-[40px] bg-white/70 dark:bg-white/5 backdrop-blur-2xl border border-white/40 dark:border-white/10 p-12 lg:p-20 shadow-2xl">
              <motion.div
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-secondary/20 bg-secondary/10 backdrop-blur-md mb-8"
                animate={{ scale: [1, 1.02, 1] }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                <span className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
                <span className="font-label-sm text-[11px] font-bold tracking-widest text-secondary uppercase">
                  {isEn ? "Direct B2B Cooperation" : "تعاون تجاري مباشر"}
                </span>
              </motion.div>

              <h2 className="font-headline-lg text-[48px] md:text-[68px] font-bold text-primary tracking-tight mb-8 leading-[1.05]">
                {isEn ? "Ready to Partner with Us?" : "جاهز لبدء شراكتك معنا؟"}
              </h2>
              <p className="font-body-lg text-[18px] text-on-surface-variant max-w-xl mx-auto mb-14 leading-relaxed">
                {isEn
                  ? "Contact our export team and receive a comprehensive price quotation within 24 hours."
                  : "تواصل مع فريق التصدير واحصل على عرض أسعار ومواصفات مفصلة خلال 24 ساعة."}
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
                <Link
                  href="/contact"
                  className="group inline-flex items-center justify-center gap-3 px-10 py-5 rounded-full bg-secondary text-white font-label-sm text-[13px] font-bold uppercase tracking-widest hover:bg-secondary-container hover:text-on-secondary-container transition-all duration-300 shadow-xl w-full sm:w-auto"
                >
                  {isEn ? "Get a Free Quote" : "احصل على عرض مجاني"}
                  <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  href="/products"
                  className="inline-flex items-center justify-center gap-3 px-10 py-5 rounded-full bg-white/80 dark:bg-white/10 border border-white/40 dark:border-white/20 text-primary font-label-sm text-[13px] font-bold uppercase tracking-widest hover:bg-white transition-all duration-300 shadow-sm w-full sm:w-auto"
                >
                  {isEn ? "Browse Products" : "تصفح المنتجات"}
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </Layout>
  );
};

export default Home;
