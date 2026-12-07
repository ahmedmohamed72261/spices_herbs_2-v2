import { FormEvent, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import { motion, AnimatePresence } from "motion/react";
import { useAppStore } from "@/store";
import { translations } from "@/lib/translations";
import api from "@/lib/api";
import {
  FiChevronDown,
  FiMenu,
  FiMoon,
  FiSearch,
  FiSun,
  FiX,
} from "react-icons/fi";
import { FaLeaf } from "react-icons/fa";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProductsOpen, setIsProductsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const { language, theme, setLanguage, toggleTheme } = useAppStore();
  const t = translations[language];
  const isEn = language === "en";
  const router = useRouter();

  const [categories, setCategories] = useState<
    { id: string; order: number; slug: string; label: string }[]
  >([]);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 18);
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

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
                label:
                  slugToKey[c.slug] || (isEn ? c.name_en : c.name_ar),
              }))
              .sort((a: any, b: any) => a.order - b.order)
          );
        }
      } catch {
        // fallback silently
      }
    })();
  }, [language, t.nav, isEn]);

  const navLinks = [
    { href: "/", label: t.nav.home },
    { href: "/products", label: t.nav.products, dropdown: true },
    { href: "/about", label: t.nav.about },
    { href: "/certificates", label: t.nav.certificates },
    { href: "/catalog", label: t.nav.catalog },
    { href: "/team", label: t.nav.team },
    { href: "/export", label: t.nav.export },
    { href: "/contact", label: t.nav.contact },
  ];

  const handleSearch = (e: FormEvent) => {
    e.preventDefault();
    const q = searchTerm.trim();
    if (q) {
      router.push(`/products?search=${encodeURIComponent(q)}`);
      setIsMenuOpen(false);
    } else {
      router.push("/products");
    }
  };

  return (
    <motion.header
      initial={{ opacity: 0, y: -18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 w-full z-50 transition-shadow duration-300 ${
        isScrolled
          ? "bg-[#F7F5EE]/95 dark:bg-[#08120C]/95 backdrop-blur-xl shadow-[0_8px_30px_rgba(15,56,30,0.08)] dark:shadow-[0_8px_30px_rgba(0,0,0,0.55)] border-b border-[#0F381E]/10 dark:border-[#84CC5C]/20"
          : "bg-[#F7F5EE]/90 dark:bg-[#08120C]/90 backdrop-blur-md border-b border-[#0F381E]/5 dark:border-white/5"
      } ${language === "ar" ? "rtl" : ""}`}
    >
      <div className="max-w-[1280px] mx-auto px-5 lg:px-10 flex items-center justify-between gap-4 h-16 md:h-[74px]">
        {/* Falcon Herbs Logo + Wordmark */}
        <Link href="/" className="flex items-center gap-2.5 group shrink-0">
          <div className="bg-white/95 rounded-xl px-1.5 py-1 shadow-sm ring-1 ring-[#0F381E]/15 dark:ring-[#84CC5C]/35 group-hover:scale-105 transition-transform">
            <img
              src="/assets/images/falcon-herbs-logo.jpg"
              alt="Falcon Herbs"
              className="h-8 md:h-9 w-auto object-contain rounded-lg"
            />
          </div>
          <div className="flex flex-col leading-none">
            <span className="font-serif-editorial text-lg font-extrabold tracking-tight text-[#0F381E] dark:text-white">
              {isEn ? "Falcon Herbs" : "فالكون هيربس"}
            </span>
            <span className="text-[10px] font-bold tracking-wider text-[#5C8D2E] dark:text-[#84CC5C] mt-0.5">
              {isEn ? "Egypt Export" : "تصدير مصر"}
            </span>
          </div>
        </Link>

        {/* Desktop Nav Links */}
        <nav className="hidden lg:flex items-center gap-4 xl:gap-5 h-full">
          {navLinks.map((link) => (
            <div key={link.href} className="relative group flex items-center h-full">
              {link.dropdown ? (
                <div className="flex cursor-pointer items-center gap-1 text-[12px] xl:text-[13px] font-semibold whitespace-nowrap text-[#526458] dark:text-[#A9BCB0] hover:text-[#0F381E] dark:hover:text-[#84CC5C] transition-colors py-2">
                  <span>{link.label}</span>
                  <FiChevronDown className="h-3.5 w-3.5 transition-transform group-hover:rotate-180" />
                  <div
                    className={`invisible absolute top-full mt-0 w-52 rounded-2xl overflow-hidden bg-white dark:bg-[#0D1A12] border border-[#0F381E]/10 dark:border-[#84CC5C]/20 shadow-2xl opacity-0 transition-all duration-200 group-hover:visible group-hover:opacity-100 ${language === "ar" ? "right-0" : "left-0"
                      }`}
                  >
                    <div className="py-2">
                      <Link
                        href="/products"
                        className="block px-5 py-2.5 text-xs font-bold text-[#0F381E] dark:text-[#84CC5C] hover:bg-[#F7F5EE] dark:hover:bg-[#14261B] transition-colors border-b border-[#0F381E]/10 dark:border-white/10 mb-1"
                      >
                        {isEn ? "All Products" : "جميع المنتجات"}
                      </Link>
                      {categories.map((cat) => (
                        <Link
                          key={cat.slug}
                          href={`/products?category=${cat.id}`}
                          className="block px-5 py-2 text-xs font-medium text-[#526458] dark:text-[#A9BCB0] hover:bg-[#F7F5EE] dark:hover:bg-[#14261B] hover:text-[#0F381E] dark:hover:text-white transition-colors"
                        >
                          {cat.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <Link
                  href={link.href}
                  className={`text-[12px] xl:text-[13px] font-semibold whitespace-nowrap transition-colors py-2 border-b-2 ${router.pathname === link.href
                      ? "border-[#0F381E] dark:border-[#84CC5C] text-[#0F381E] dark:text-white font-bold"
                      : "border-transparent text-[#526458] dark:text-[#A9BCB0] hover:text-[#0F381E] dark:hover:text-white"
                    }`}
                >
                  {link.label}
                </Link>
              )}
            </div>
          ))}
        </nav>

        {/* Desktop Search + Actions */}
        <div className="hidden lg:flex items-center gap-2.5">
          <form onSubmit={handleSearch} className="relative">
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder={isEn ? "Search herbs..." : "ابحث عن الأعشاب..."}
              className="w-36 xl:w-44 rounded-full bg-white dark:bg-[#122318] border border-[#0F381E]/12 dark:border-[#84CC5C]/20 ps-4 pe-9 py-2 text-xs text-[#0F2918] dark:text-white placeholder:text-[#526458]/70 dark:placeholder:text-[#A9BCB0]/70 focus:outline-none focus:ring-2 focus:ring-[#5C8D2E]"
            />
            <button
              type="submit"
              aria-label="Search"
              className="absolute top-1/2 -translate-y-1/2 end-3 text-[#0F381E] dark:text-[#84CC5C]"
            >
              <FiSearch className="w-3.5 h-3.5" />
            </button>
          </form>

          <button
            onClick={() => setLanguage(language === "en" ? "ar" : "en")}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#0F381E]/15 dark:border-[#84CC5C]/25 bg-white dark:bg-[#122318] text-[#0F381E] dark:text-white hover:border-[#5C8D2E] transition-colors"
            title="Change language"
          >
            <span className="font-bold text-xs">{language === "en" ? "AR" : "EN"}</span>
          </button>

          <button
            onClick={toggleTheme}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#0F381E]/15 dark:border-[#84CC5C]/25 bg-white dark:bg-[#122318] text-[#0F381E] dark:text-white hover:border-[#5C8D2E] transition-colors"
            title="Toggle theme"
          >
            {theme === "light" ? <FiMoon className="h-4 w-4" /> : <FiSun className="h-4 w-4" />}
          </button>

          <Link
            href="/contact"
            className="inline-flex items-center justify-center text-xs px-4 xl:px-5 py-2.5 rounded-full whitespace-nowrap bg-[#0F381E] dark:bg-[#84CC5C] text-white dark:text-[#06160B] hover:bg-[#144727] dark:hover:brightness-110 transition-colors shadow-md font-bold"
          >
            {isEn ? "Get Quote" : "اطلب السعر"}
          </Link>
        </div>

        {/* Mobile Toggle & Actions */}
        <div className="flex lg:hidden items-center gap-1.5">
          <button
            onClick={() => setLanguage(language === "en" ? "ar" : "en")}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-white dark:bg-[#122318] text-[#0F381E] dark:text-white border border-[#0F381E]/10 dark:border-white/10"
            title="Change language"
          >
            <span className="font-bold text-xs">{language === "en" ? "AR" : "EN"}</span>
          </button>

          <button
            onClick={toggleTheme}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-white dark:bg-[#122318] text-[#0F381E] dark:text-white border border-[#0F381E]/10 dark:border-white/10"
            title="Toggle theme"
          >
            {theme === "light" ? <FiMoon className="h-4 w-4" /> : <FiSun className="h-4 w-4" />}
          </button>

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="p-2 text-[#0F381E] dark:text-white"
            aria-label="Toggle Menu"
          >
            {isMenuOpen ? <FiX className="h-6 w-6" /> : <FiMenu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden overflow-hidden border-t border-[#0F381E]/10 dark:border-white/10 bg-[#F7F5EE]/95 dark:bg-[#08120C]/95 backdrop-blur-xl px-6 py-4"
          >
            <form onSubmit={handleSearch} className="relative mb-4">
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder={isEn ? "Search for herbs..." : "ابحث عن الأعشاب..."}
                className="w-full rounded-full bg-white dark:bg-[#122318] border border-[#0F381E]/15 dark:border-white/15 ps-4 pe-10 py-2.5 text-sm text-[#0F2918] dark:text-white"
              />
              <button
                type="submit"
                className="absolute top-1/2 -translate-y-1/2 end-3.5 text-[#0F381E] dark:text-[#84CC5C]"
              >
                <FiSearch className="w-4 h-4" />
              </button>
            </form>

            <div className="flex flex-col space-y-1">
              {navLinks.map((link) => (
                <div key={link.href}>
                  {link.dropdown ? (
                    <div className="py-1.5">
                      <button
                        onClick={() => setIsProductsOpen(!isProductsOpen)}
                        className="flex w-full items-center justify-between text-sm font-bold text-[#0F2918] dark:text-white py-1"
                      >
                        <span>{link.label}</span>
                        <FiChevronDown
                          className={`h-4 w-4 transition-transform ${isProductsOpen ? "rotate-180" : ""
                            }`}
                        />
                      </button>
                      <AnimatePresence>
                        {isProductsOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="overflow-hidden ps-4 pt-1.5 space-y-1 border-s-2 border-[#5C8D2E]/40 ms-2 mt-1"
                          >
                            <Link
                              href="/products"
                              onClick={() => setIsMenuOpen(false)}
                              className="block py-1 text-xs font-bold text-[#0F381E] dark:text-[#84CC5C]"
                            >
                              {isEn ? "All Products" : "جميع المنتجات"}
                            </Link>
                            {categories.map((cat) => (
                              <Link
                                key={cat.slug}
                                href={`/products?category=${cat.id}`}
                                onClick={() => setIsMenuOpen(false)}
                                className="block py-1 text-xs text-[#526458] dark:text-[#A9BCB0]"
                              >
                                {cat.label}
                              </Link>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ) : (
                    <Link
                      href={link.href}
                      onClick={() => setIsMenuOpen(false)}
                      className={`block py-2 text-sm font-semibold ${router.pathname === link.href
                          ? "text-[#0F381E] dark:text-[#84CC5C] font-bold"
                          : "text-[#526458] dark:text-[#A9BCB0]"
                        }`}
                    >
                      {link.label}
                    </Link>
                  )}
                </div>
              ))}
              <Link
                href="/contact"
                onClick={() => setIsMenuOpen(false)}
                className="mt-3 w-full text-center py-3 rounded-full bg-[#0F381E] dark:bg-[#84CC5C] text-white dark:text-[#06160B] text-xs font-bold uppercase tracking-wider"
              >
                {isEn ? "Get Quote" : "اطلب السعر"}
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Navbar;
