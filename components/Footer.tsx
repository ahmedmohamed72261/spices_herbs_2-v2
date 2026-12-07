import { FormEvent, useEffect, useState } from "react";
import Link from "next/link";
import { FaFacebookF, FaInstagram, FaLeaf, FaWhatsapp, FaYoutube } from "react-icons/fa";
import { FiSend } from "react-icons/fi";
import toast from "react-hot-toast";
import { useAppStore } from "@/store";
import { translations } from "@/lib/translations";
import api from "@/lib/api";

const Footer = () => {
  const { language } = useAppStore();
  const [categories, setCategories] = useState<
    { id: string; order: number; slug: string; label: string }[]
  >([]);
  const [email, setEmail] = useState("");
  const t = translations[language];
  const isEn = language === "en";

  useEffect(() => {
    (async () => {
      try {
        const res = await api.get("/categories");
        const data = res.data?.data || res.data || [];
        if (Array.isArray(data)) {
          const slugToKey: Record<string, string> = {
            herbs: t.nav.herbs,
            spices: t.nav.spices,
            seeds: t.nav.seeds,
            "dried-flowers": t.nav.driedFlowers,
            "herbal-teas": t.nav.herbalTeas,
            botanicals: t.nav.botanicals,
          };
          setCategories(
            data
              .filter((c: any) => c.is_active !== false)
              .map((c: any) => ({
                id: c._id || c.id,
                order: c.order ?? 0,
                slug: c.slug,
                label: slugToKey[c.slug] || (isEn ? c.name_en : c.name_ar),
              }))
              .sort((a: any, b: any) => a.order - b.order)
          );
        }
      } catch {
        // fallback silently
      }
    })();
  }, [language, t.nav, isEn]);

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    toast.success(
      isEn
        ? "Subscribed to seasonal harvest updates!"
        : "تم الاشتراك في نشرة مواسم الحصاد بنجاح!"
    );
    setEmail("");
  };

  const quickLinks = [
    { href: "/", label: t.nav.home },
    { href: "/products", label: t.nav.products },
    { href: "/about", label: t.nav.about },
    { href: "/contact", label: t.nav.contact },
  ];

  const careLinks = [
    { href: "/certificates", label: t.nav.certificates },
    { href: "/catalog", label: t.nav.catalog },
    { href: "/export", label: t.nav.export },
    { href: "/team", label: t.nav.team },
  ];

  return (
    <footer
      className={`relative w-full bg-[#0F381E] dark:bg-[#06120B] text-white pt-6 ${
        language === "ar" ? "rtl" : ""
      }`}
    >
      {/* Layered Organic Silk Botanical Wave */}
      <div className="w-full overflow-hidden leading-none -mt-16 sm:-mt-20 mb-4 pointer-events-none select-none">
        <svg
          viewBox="0 0 1440 120"
          className="w-full h-14 sm:h-20 md:h-24 block"
          preserveAspectRatio="none"
        >
          <path
            d="M0,78 C360,12 680,108 1080,46 C1260,18 1365,32 1440,52 L1440,120 L0,120 Z"
            className="fill-[#5C8D2E]/25 dark:fill-[#84CC5C]/15"
          />
          <path
            d="M0,92 C280,28 620,115 980,58 C1200,24 1340,42 1440,66 L1440,120 L0,120 Z"
            className="fill-[#0F381E] dark:fill-[#06120B]"
          />
        </svg>
      </div>

      <div className="max-w-[1260px] mx-auto px-6 lg:px-10 pt-4 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/15">
          {/* Brand Column */}
          <div className="lg:col-span-3 space-y-5">
            <Link href="/" className="flex items-center gap-3">
              <div className="bg-white rounded-xl px-1.5 py-1 shadow-md">
                <img
                  src="/assets/images/falcon-herbs-logo.jpg"
                  alt="Falcon Herbs"
                  className="h-9 w-auto object-contain rounded-lg"
                />
              </div>
              <div className="flex flex-col leading-none">
                <span className="font-serif-editorial text-xl font-extrabold text-white">
                  {isEn ? "Falcon Herbs" : "فالكون هيربس"}
                </span>
                <span className="text-[11px] font-medium text-[#C7E0A8] mt-0.5">
                  {isEn ? "Egypt Export" : "تصدير مصر"}
                </span>
              </div>
            </Link>

            <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
              {isEn
                ? "Sustainably grown Egyptian medicinal herbs, spices, and botanicals exported worldwide."
                : "أعشاب طبية وتوابل ونباتات مصرية مزروعة بشكل مستدام ومصدرة لجميع أنحاء العالم."}
            </p>

            <div className="flex items-center gap-2.5 pt-1">
              {[
                { icon: FaFacebookF, href: "#", label: "Facebook" },
                { icon: FaInstagram, href: "#", label: "Instagram" },
                { icon: FaYoutube, href: "#", label: "YouTube" },
                { icon: FaWhatsapp, href: "https://wa.me/2001021500622", label: "WhatsApp" },
              ].map((soc, i) => {
                const Icon = soc.icon;
                return (
                  <a
                    key={i}
                    href={soc.href}
                    target={soc.href.startsWith("http") ? "_blank" : undefined}
                    rel="noreferrer"
                    aria-label={soc.label}
                    className="w-8 h-8 rounded-full bg-white/10 hover:bg-[#84CC5C] hover:text-[#06160B] text-white flex items-center justify-center transition-colors"
                  >
                    <Icon className="w-3.5 h-3.5" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 lg:border-s lg:border-white/15 lg:ps-6 space-y-4">
            <h4 className="text-sm font-bold text-white">
              {isEn ? "Quick Links" : "روابط سريعة"}
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm text-white/75">
              {quickLinks.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="hover:text-[#84CC5C] transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div className="lg:col-span-2 lg:border-s lg:border-white/15 lg:ps-6 space-y-4">
            <h4 className="text-sm font-bold text-white">
              {isEn ? "Categories" : "التصنيفات"}
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm text-white/75">
              {(categories.length > 0
                ? categories.slice(0, 4)
                : [
                    { id: "herbs", slug: "herbs", label: isEn ? "Herbal Teas" : "أعشاب الشاي" },
                    { id: "medicinal", slug: "medicinal", label: isEn ? "Medicinal Herbs" : "أعشاب طبية" },
                    { id: "spices", slug: "spices", label: isEn ? "Natural Spices" : "توابل طبيعية" },
                    { id: "seeds", slug: "seeds", label: isEn ? "Organic Seeds" : "بذور عضوية" },
                  ]
              ).map((cat) => (
                <li key={cat.slug}>
                  <Link
                    href={`/products?category=${cat.id}`}
                    className="hover:text-[#84CC5C] transition-colors"
                  >
                    {cat.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Care */}
          <div className="lg:col-span-2 lg:border-s lg:border-white/15 lg:ps-6 space-y-4">
            <h4 className="text-sm font-bold text-white">
              {isEn ? "Export & Care" : "التصدير والجودة"}
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm text-white/75">
              {careLinks.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="hover:text-[#84CC5C] transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div className="lg:col-span-3 lg:border-s lg:border-white/15 lg:ps-6 space-y-4">
            <h4 className="text-sm font-bold text-white">
              {isEn ? "Stay Connected" : "ابقَ على تواصل"}
            </h4>
            <p className="text-xs text-white/75 leading-relaxed">
              {isEn
                ? "Join our newsletter for the latest harvest seasons and export offers."
                : "اشترك في نشرتنا للحصول على مواعيد الحصاد وعروض التصدير."}
            </p>
            <form onSubmit={handleSubscribe} className="relative flex items-center">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={isEn ? "Your email address" : "بريدك الإلكتروني"}
                className="w-full rounded-full bg-white text-[#0F2918] placeholder:text-[#526458] ps-4 pe-12 py-2.5 text-xs focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Subscribe"
                className="absolute end-1 w-8 h-8 rounded-full bg-[#0F381E] hover:bg-[#5C8D2E] text-white flex items-center justify-center transition-colors"
              >
                <FiSend className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/70">
          <div>
            © {new Date().getFullYear()} {isEn ? "Falcon Herbs Egypt. All rights reserved." : "فالكون هيربس مصر. جميع الحقوق محفوظة."}
          </div>
          <div className="flex items-center gap-6">
            <Link href="/about" className="hover:text-white transition-colors">
              {isEn ? "Privacy Policy" : "سياسة الخصوصية"}
            </Link>
            <Link href="/certificates" className="hover:text-white transition-colors">
              {isEn ? "Quality Standards" : "معايير الجودة"}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
