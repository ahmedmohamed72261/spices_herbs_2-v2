import { FC } from "react";
import Link from "next/link";
import { FiArrowRight, FiCheckCircle } from "react-icons/fi";
import { getAssetUrl } from "@/lib/api";
import { useAppStore } from "@/store";

interface ProductCardProps {
  id: number | string;
  name: string;
  category: string;
  description: string;
  image?: string | null;
  isFeatured?: boolean;
}

const ProductCard: FC<ProductCardProps> = ({
  id,
  name,
  category,
  description,
  image,
  isFeatured = false,
}) => {
  const { language } = useAppStore();
  const isEn = language === "en";

  return (
    <Link href={`/products/${id}`} className="block h-full group">
      <article className="botanical-card h-full rounded-[28px] p-3.5 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 relative">
        {/* Image Frame */}
        <div className="relative aspect-[4/3] rounded-[20px] overflow-hidden bg-[#FAF8F2] dark:bg-[#122318]">
          {image ? (
            <img
              src={getAssetUrl(image)}
              alt={name}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-xs font-bold text-[#526458] dark:text-[#A9BCB0]">
              {isEn ? "No Image" : "بدون صورة"}
            </div>
          )}

          {/* Category Pill */}
          <span className="absolute top-3 start-3 px-3 py-1 rounded-full bg-[#0F381E]/90 dark:bg-[#84CC5C] text-white dark:text-[#06160B] text-[10px] font-extrabold uppercase tracking-wider backdrop-blur-md shadow-sm">
            {category}
          </span>

          {isFeatured && (
            <span className="absolute top-3 end-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/90 dark:bg-[#0D1A12]/90 text-[#0F381E] dark:text-[#84CC5C] text-[10px] font-bold shadow-sm">
              <FiCheckCircle className="w-3 h-3" />
              {isEn ? "Organic" : "عضوي"}
            </span>
          )}
        </div>

        {/* Content */}
        <div className="pt-4 px-1.5 pb-1 flex flex-col flex-1 justify-between">
          <div>
            <h3 className="font-serif-editorial text-xl font-bold text-[#0F2918] dark:text-white mb-1.5 line-clamp-1 group-hover:text-[#5C8D2E] dark:group-hover:text-[#84CC5C] transition-colors">
              {name}
            </h3>
            <p className="text-xs sm:text-sm text-[#526458] dark:text-[#A9BCB0] line-clamp-2 leading-relaxed mb-4">
              {description}
            </p>
          </div>

          <div className="pt-3 border-t border-[#0F381E]/10 dark:border-white/10 flex items-center justify-between">
            <span className="text-[11px] font-extrabold text-[#5C8D2E] dark:text-[#84CC5C] uppercase tracking-wider">
              {isEn ? "View Specifications" : "المواصفات الفنية"}
            </span>
            <span className="w-9 h-9 rounded-full bg-[#0F381E] dark:bg-[#84CC5C] text-white dark:text-[#06160B] flex items-center justify-center group-hover:bg-[#5C8D2E] transition-colors shadow-sm">
              <FiArrowRight className={`w-4 h-4 ${isEn ? "" : "rotate-180"}`} />
            </span>
          </div>
        </div>
      </article>
    </Link>
  );
};

export default ProductCard;
