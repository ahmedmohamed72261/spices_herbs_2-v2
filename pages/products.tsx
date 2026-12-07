import { useState, useEffect, useCallback, useMemo } from "react";
import { useRouter } from "next/router";
import Layout from "@/components/Layout";
import PageHero from "@/components/PageHero";
import ProductCard from "@/components/ProductCard";
import { useAppStore } from "@/store";
import { translations } from "@/lib/translations";
import { FiPackage, FiRefreshCw, FiSearch } from "react-icons/fi";
import { useApi, Product, Category } from "@/hooks/useApi";
import api from "@/lib/api";

const Products = () => {
  const { language } = useAppStore();
  const router = useRouter();
  const t = translations[language];
  const page = t.productsPage;
  const isEn = language === "en";

  const { categories, loading: apiLoading, errors, fetchCategories } = useApi();

  const [products, setProducts] = useState<Product[]>([]);
  const [loadingProducts, setLoadingProducts] = useState(false);
  const [errorProducts, setErrorProducts] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState("");

  const loading = apiLoading.categories || loadingProducts;
  const error = errors.categories || errorProducts;

  useEffect(() => {
    if (!router.isReady) return;
    const cat = router.query.category as string | undefined;
    const search = router.query.search as string | undefined;
    if (search !== undefined) setSearchTerm(search);

    if (cat && categories.length > 0) {
      const matchedCategory = categories.find(
        (c) => c.slug === cat || c.id.toString() === cat
      );
      setSelectedCategory(matchedCategory ? matchedCategory.id.toString() : cat);
    } else if (!cat) {
      setSelectedCategory(null);
    }
  }, [router.isReady, router.query.category, router.query.search, categories]);

  useEffect(() => {
    if (categories.length === 0) fetchCategories();
  }, [categories.length]);

  const normalizeItem = (item: any) => (item ? { ...item, id: item.id ?? item._id } : null);

  const fetchProducts = useCallback(async () => {
    setLoadingProducts(true);
    setErrorProducts(false);
    try {
      const params = selectedCategory ? { category_id: selectedCategory } : {};
      const response = await api.get("/products", { params });
      const data = response.data?.data || response.data || [];
      setProducts(Array.isArray(data) ? data.map(normalizeItem).filter(Boolean) : []);
    } catch {
      setErrorProducts(true);
    } finally {
      setLoadingProducts(false);
    }
  }, [selectedCategory]);

  useEffect(() => {
    if (router.isReady) fetchProducts();
  }, [fetchProducts, router.isReady]);

  const handleCategoryClick = useCallback(
    (id: string | null) => {
      if (id) {
        const category = categories.find((c) => c.id.toString() === id);
        if (category && category.slug) {
          router.push(`/products?category=${category.slug}`, undefined, { shallow: true });
        } else {
          router.push(`/products?category=${id}`, undefined, { shallow: true });
        }
      } else {
        router.push("/products", undefined, { shallow: true });
      }
    },
    [router, categories]
  );

  const isCategoryActive = useCallback(
    (cat: Category) => !!selectedCategory && cat.id?.toString() === selectedCategory,
    [selectedCategory]
  );

  const visibleProducts = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    if (!q) return products;
    return products.filter((p) => {
      const hay = `${p.name_en || ""} ${p.name_ar || ""} ${p.short_description_en || ""}`.toLowerCase();
      return hay.includes(q);
    });
  }, [products, searchTerm]);

  return (
    <Layout title={t.products.title}>
      <PageHero
        badge={page.heroBadge}
        title={t.products.title}
        subtitle={page.heroDescription}
        breadcrumbs={[
          { label: t.nav.home, href: "/" },
          { label: t.nav.products },
        ]}
      />

      <section className={`py-14 lg:py-20 pb-28 bg-[#F7F5EE] dark:bg-[#08120C] min-h-[60vh] ${isEn ? "" : "rtl"}`}>
        <div className="max-w-[1280px] mx-auto px-5 lg:px-10">
          {/* Filters + Live Search */}
          <div className="mb-12 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
            <div className="botanical-pill-bar rounded-full p-1.5 inline-flex items-center gap-1.5 flex-wrap self-start">
              <button
                onClick={() => handleCategoryClick(null)}
                className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all ${!selectedCategory
                    ? "bg-[#0F381E] dark:bg-[#84CC5C] text-white dark:text-[#06160B] shadow-md"
                    : "text-[#526458] dark:text-[#A9BCB0] hover:text-[#0F381E] dark:hover:text-white"
                  }`}
              >
                {t.products.allCategories}
              </button>
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => handleCategoryClick(category.id.toString())}
                  className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all ${isCategoryActive(category)
                      ? "bg-[#0F381E] dark:bg-[#84CC5C] text-white dark:text-[#06160B] shadow-md"
                      : "text-[#526458] dark:text-[#A9BCB0] hover:text-[#0F381E] dark:hover:text-white"
                    }`}
                >
                  {isEn ? category.name_en : category.name_ar}
                </button>
              ))}
            </div>

            <div className="relative min-w-[260px]">
              <FiSearch className="w-4 h-4 text-[#526458] dark:text-[#A9BCB0] absolute top-1/2 -translate-y-1/2 start-4" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder={isEn ? "Filter botanicals..." : "ابحث في المنتجات..."}
                className="w-full ps-10 pe-4 py-2.5 rounded-full botanical-pill-bar text-xs sm:text-sm text-[#0F2918] dark:text-white placeholder:text-[#526458]/70 dark:placeholder:text-[#A9BCB0]/70 focus:outline-none focus:ring-2 focus:ring-[#5C8D2E]"
              />
            </div>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div
                  key={i}
                  className="botanical-card h-[380px] rounded-[28px] p-4 animate-pulse flex flex-col gap-4"
                >
                  <div className="h-52 bg-black/5 dark:bg-white/10 rounded-[20px] w-full" />
                  <div className="h-5 bg-black/5 dark:bg-white/10 rounded-md w-2/3" />
                  <div className="h-4 bg-black/5 dark:bg-white/10 rounded-md w-full" />
                </div>
              ))}
            </div>
          ) : error ? (
            <div className="botanical-card rounded-[32px] max-w-lg mx-auto text-center p-12">
              <div className="w-16 h-16 mx-auto mb-5 bg-[#0F381E]/10 dark:bg-[#84CC5C]/15 rounded-2xl flex items-center justify-center text-[#0F381E] dark:text-[#84CC5C]">
                <FiPackage className="w-7 h-7" />
              </div>
              <p className="font-serif-editorial text-2xl font-bold text-[#0F381E] dark:text-white mb-2">
                {t.common.error}
              </p>
              <p className="text-sm text-[#526458] dark:text-[#A9BCB0] mb-6">
                {isEn
                  ? "Unable to load products. Please try again."
                  : "تعذر تحميل المنتجات. يرجى المحاولة مرة أخرى."}
              </p>
              <button
                onClick={() => {
                  fetchCategories();
                  fetchProducts();
                }}
                className="inline-flex items-center gap-2 text-xs font-bold px-7 py-3.5 rounded-full bg-[#0F381E] dark:bg-[#84CC5C] text-white dark:text-[#06160B] uppercase tracking-wider shadow-lg"
              >
                <FiRefreshCw className="w-4 h-4" />
                <span>{isEn ? "Retry" : "إعادة المحاولة"}</span>
              </button>
            </div>
          ) : visibleProducts.length === 0 ? (
            <div className="botanical-card rounded-[32px] max-w-lg mx-auto text-center p-12">
              <p className="font-serif-editorial text-2xl font-bold text-[#0F381E] dark:text-white">
                {t.common.noData}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {visibleProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  id={product.id}
                  name={isEn ? product.name_en : product.name_ar}
                  category={
                    (isEn ? product.category?.name_en : product.category?.name_ar) ||
                    (isEn ? "Botanical" : "نباتات طبية")
                  }
                  description={
                    (isEn
                      ? product.short_description_en || product.description_en
                      : product.short_description_ar || product.description_ar) || ""
                  }
                  image={product.image ?? null}
                />
              ))}
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
};

export default Products;
