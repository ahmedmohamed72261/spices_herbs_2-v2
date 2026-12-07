import { useState } from "react";
import { useRouter } from "next/router";
import Link from "next/link";
import Layout from "@/components/Layout";
import PageHero from "@/components/PageHero";
import ProductCard from "@/components/ProductCard";
import { useAppStore } from "@/store";
import { translations } from "@/lib/translations";
import api, { getAssetUrl } from "@/lib/api";
import {
  FiArchive,
  FiArrowLeft,
  FiAward,
  FiCheck,
  FiChevronRight,
  FiClock,
  FiCloud,
  FiDroplet,
  FiLayers,
  FiMapPin,
  FiSend,
  FiTruck,
} from "react-icons/fi";
import { GetStaticProps, GetStaticPaths } from "next";

interface Product {
  id: number;
  name_en: string;
  name_ar: string;
  short_description_en: string;
  short_description_ar: string;
  description_en: string;
  description_ar: string;
  image: string | null;
  images: string[] | null;
  category: {
    id: number;
    name_en: string;
    name_ar: string;
  };
  price?: number | string;
  sku?: string;
  stock?: number;
  is_featured?: boolean;
  origin?: string;
  form?: string;
  color?: string;
  purity?: string;
  moisture?: string;
  packaging?: string;
  shelf_life?: string;
  certifications?: string[];
  export_availability?: string;
}

interface ProductDetailsProps {
  product: Product | null;
  suggestedProducts: Product[];
}

const specIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  origin: FiMapPin,
  form: FiLayers,
  color: FiDroplet,
  purity: FiAward,
  moisture: FiCloud,
  packaging: FiArchive,
  shelf_life: FiClock,
  export_availability: FiSend,
};

const ProductDetails = ({ product, suggestedProducts }: ProductDetailsProps) => {
  const router = useRouter();
  const { language } = useAppStore();
  const t = translations[language];
  const isEn = language === "en";

  const [selectedImage, setSelectedImage] = useState<string | null>(product?.image || null);

  const specFields = [
    { label: isEn ? "Origin" : "بلد المنشأ", key: "origin" },
    { label: isEn ? "Form" : "الشكل", key: "form" },
    { label: isEn ? "Color" : "اللون", key: "color" },
    { label: isEn ? "Purity" : "النقاء", key: "purity" },
    { label: isEn ? "Moisture" : "الرطوبة", key: "moisture" },
    { label: isEn ? "Packaging" : "التغليف", key: "packaging" },
    { label: isEn ? "Shelf Life" : "مدة الصلاحية", key: "shelf_life" },
    { label: isEn ? "Export Availability" : "التوفر للتصدير", key: "export_availability" },
  ];

  if (!product) {
    return (
      <Layout title={t.products.title}>
        <div className="min-h-[75vh] flex flex-col items-center justify-center bg-[#F7F5EE] dark:bg-[#08120C] px-6">
          <p className="font-serif-editorial text-2xl font-bold text-[#0F381E] dark:text-white mb-6">
            {t.common.noData}
          </p>
          <button
            onClick={() => router.push("/products")}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0F381E] dark:bg-[#84CC5C] text-white dark:text-[#06160B] text-xs font-bold uppercase tracking-wider"
          >
            <FiArrowLeft className="w-4 h-4" />
            <span>{isEn ? "Back to Products" : "العودة للمنتجات"}</span>
          </button>
        </div>
      </Layout>
    );
  }

  const productName = isEn ? product.name_en : product.name_ar;
  const productDesc = isEn ? product.description_en : product.description_ar;
  const categoryName = isEn ? product.category?.name_en : product.category?.name_ar;
  const price = Number(product.price);
  const hasPrice = price > 0;

  return (
    <Layout title={productName}>
      <PageHero
        badge={categoryName}
        title={productName}
        breadcrumbs={[
          { label: t.nav.home, href: "/" },
          { label: t.nav.products, href: "/products" },
          { label: productName },
        ]}
      />

      <section className={`py-14 lg:py-20 bg-[#F7F5EE] dark:bg-[#08120C] ${isEn ? "" : "rtl"}`}>
        <div className="max-w-[1280px] mx-auto px-5 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
            {/* Image Gallery (5 cols) */}
            <div className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start space-y-4">
              <div className="botanical-card rounded-[32px] p-3">
                <div className="relative rounded-[24px] overflow-hidden aspect-square bg-[#FAF8F2] dark:bg-[#122318]">
                  {selectedImage ? (
                    <img
                      src={getAssetUrl(selectedImage)}
                      alt={productName}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-sm font-bold text-[#526458] dark:text-[#A9BCB0]">
                      {productName}
                    </div>
                  )}
                  {product.is_featured && (
                    <span className="absolute top-4 start-4 px-3 py-1 rounded-full bg-[#0F381E] dark:bg-[#84CC5C] text-white dark:text-[#06160B] text-[10px] font-extrabold uppercase tracking-wider">
                      {isEn ? "Featured" : "مميز"}
                    </span>
                  )}
                </div>
              </div>

              {product.images && product.images.length > 0 && (
                <div className="flex gap-3 overflow-x-auto pb-1">
                  {product.image && (
                    <button
                      onClick={() => setSelectedImage(product.image)}
                      className={`w-20 h-20 rounded-2xl overflow-hidden shrink-0 border-2 transition ${
                        selectedImage === product.image
                          ? "border-[#0F381E] dark:border-[#84CC5C]"
                          : "border-transparent opacity-70 hover:opacity-100"
                      }`}
                    >
                      <img src={getAssetUrl(product.image)} alt="Main" className="w-full h-full object-cover" />
                    </button>
                  )}
                  {product.images.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSelectedImage(img)}
                      className={`w-20 h-20 rounded-2xl overflow-hidden shrink-0 border-2 transition ${
                        selectedImage === img
                          ? "border-[#0F381E] dark:border-[#84CC5C]"
                          : "border-transparent opacity-70 hover:opacity-100"
                      }`}
                    >
                      <img src={getAssetUrl(img)} alt={`Gallery ${idx}`} className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Product Specs & Overview (7 cols) */}
            <div className="lg:col-span-7 space-y-6">
              <div className="botanical-card rounded-[32px] p-7 sm:p-9 space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#0F381E]/10 dark:border-white/10">
                  <div>
                    <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#5C8D2E] dark:text-[#84CC5C] block mb-1">
                      {categoryName}
                    </span>
                    <h2 className="font-serif-editorial text-2xl sm:text-3xl font-extrabold text-[#0F381E] dark:text-white">
                      {productName}
                    </h2>
                  </div>

                  {hasPrice && (
                    <div className="px-4 py-2 rounded-2xl bg-[#0F381E]/10 dark:bg-[#84CC5C]/15 text-[#0F381E] dark:text-[#84CC5C]">
                      <span className="font-serif-editorial text-2xl font-extrabold">
                        ${price.toFixed(2)}
                      </span>
                      <span className="text-xs font-bold ms-1">
                        / {isEn ? "kg" : "كجم"}
                      </span>
                    </div>
                  )}
                </div>

                <p className="text-sm sm:text-base text-[#526458] dark:text-[#A9BCB0] leading-relaxed border-s-2 border-[#5C8D2E] ps-4 italic">
                  {isEn ? product.short_description_en : product.short_description_ar}
                </p>

                <div className="text-sm text-[#526458] dark:text-[#A9BCB0] leading-relaxed whitespace-pre-wrap">
                  {productDesc}
                </div>

                <div className="flex flex-wrap gap-3 pt-2">
                  <a
                    href={(() => {
                      const phone = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "201102737769";
                      const msg = isEn
                        ? `Hello Falcon Herbs! I'm interested in ${productName}.`
                        : `مرحباً فالكون هيربس، أنا مهتم بمنتج ${productName}.`;
                      return `https://wa.me/${phone}?text=${encodeURIComponent(msg)}`;
                    })()}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-[#0F381E] dark:bg-[#84CC5C] text-white dark:text-[#06160B] hover:bg-[#144727] text-xs font-extrabold uppercase tracking-wider shadow-lg transition"
                  >
                    <FiTruck className="w-4 h-4" />
                    <span>{isEn ? "Request Export Quote" : "طلب عرض سعر تصدير"}</span>
                  </a>

                  <Link
                    href="/products"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-[#0F381E]/20 dark:border-white/15 text-xs font-bold text-[#0F381E] dark:text-white hover:border-[#5C8D2E] transition"
                  >
                    <FiArrowLeft className={`w-4 h-4 ${isEn ? "" : "rotate-180"}`} />
                    <span>{isEn ? "All Botanicals" : "جميع المنتجات"}</span>
                  </Link>
                </div>
              </div>

              {/* Specifications Table Card */}
              <div className="botanical-card rounded-[32px] p-7 sm:p-9">
                <h3 className="font-serif-editorial text-xl font-bold text-[#0F381E] dark:text-white mb-5">
                  {isEn ? "Export Specifications" : "مواصفات التصدير"}
                </h3>
                <div className="divide-y divide-[#0F381E]/10 dark:divide-white/10">
                  {specFields.map((field) => {
                    const value = (product as any)[field.key];
                    if (!value || (Array.isArray(value) && value.length === 0)) return null;
                    const Icon = specIcons[field.key];
                    return (
                      <div key={field.key} className="flex items-center justify-between py-3 text-sm">
                        <span className="flex items-center gap-3 font-semibold text-[#526458] dark:text-[#A9BCB0]">
                          {Icon && <Icon className="w-4 h-4 text-[#5C8D2E] dark:text-[#84CC5C]" />}
                          {field.label}
                        </span>
                        <span className="font-bold text-[#0F2918] dark:text-white">{value}</span>
                      </div>
                    );
                  })}

                  {product.certifications && product.certifications.length > 0 && (
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-4">
                      <span className="flex items-center gap-3 text-sm font-semibold text-[#526458] dark:text-[#A9BCB0]">
                        <FiCheck className="w-4 h-4 text-[#5C8D2E] dark:text-[#84CC5C]" />
                        {isEn ? "Certifications" : "الشهادات"}
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {product.certifications.map((cert: string, i: number) => (
                          <span
                            key={i}
                            className="px-3 py-1 rounded-full bg-[#0F381E]/10 dark:bg-[#84CC5C]/15 text-[#0F381E] dark:text-[#84CC5C] text-[10px] font-extrabold uppercase tracking-wider"
                          >
                            {cert}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {suggestedProducts.length > 0 && (
        <section className={`py-16 pb-28 bg-[#F1EFE3] dark:bg-[#0B1710] border-t border-[#0F381E]/10 dark:border-white/10 ${isEn ? "" : "rtl"}`}>
          <div className="max-w-[1280px] mx-auto px-5 lg:px-10">
            <div className="flex items-end justify-between mb-10">
              <div>
                <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#5C8D2E] dark:text-[#84CC5C] block mb-2">
                  {isEn ? "Related Portfolio" : "قد يعجبك أيضاً"}
                </span>
                <h2 className="font-serif-editorial text-3xl font-extrabold text-[#0F381E] dark:text-white">
                  {isEn ? "Related Products" : "منتجات ذات صلة"}
                </h2>
              </div>
              <Link
                href="/products"
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0F381E] dark:text-[#84CC5C]"
              >
                <span>{isEn ? "View All" : "عرض الكل"}</span>
                <FiChevronRight className={`w-4 h-4 ${isEn ? "" : "rotate-180"}`} />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {suggestedProducts.map((prod) => (
                <ProductCard
                  key={prod.id}
                  id={prod.id}
                  name={isEn ? prod.name_en : prod.name_ar}
                  category={(isEn ? prod.category?.name_en : prod.category?.name_ar) || ""}
                  description={isEn ? prod.short_description_en : prod.short_description_ar}
                  image={prod.image}
                  isFeatured={prod.is_featured}
                />
              ))}
            </div>
          </div>
        </section>
      )}
    </Layout>
  );
};

export const getStaticPaths: GetStaticPaths = async () => {
  try {
    const response = await api.get("/products?limit=1000");
    const products = response.data?.data || response.data || [];
    const paths = products.map((product: Product) => ({
      params: { id: product.id.toString() },
    }));
    return { paths, fallback: "blocking" };
  } catch {
    return { paths: [], fallback: "blocking" };
  }
};

export const getStaticProps: GetStaticProps<ProductDetailsProps> = async ({ params }) => {
  try {
    const productId = params?.id;
    const productResponse = await api.get(`/products/${productId}`);
    const product = productResponse.data?.data || productResponse.data;
    if (!product) return { notFound: true };

    let suggestedProducts: Product[] = [];
    if (product.category?.id) {
      try {
        const suggestedResponse = await api.get("/products", {
          params: { category_id: product.category.id },
        });
        const allSuggested = suggestedResponse.data?.data || suggestedResponse.data || [];
        suggestedProducts = allSuggested.filter((p: Product) => p.id !== product.id).slice(0, 3);
      } catch {
        // silent
      }
    }

    if (product.price) product.price = Number(product.price);

    return {
      props: { product, suggestedProducts },
    };
  } catch {
    return { notFound: true };
  }
};

export default ProductDetails;
