import { ReactNode } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { FiChevronRight } from "react-icons/fi";
import { useAppStore } from "@/store";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface PageHeroProps {
  title: string;
  accentWord?: string;
  subtitle?: string;
  badge?: string;
  breadcrumbs?: BreadcrumbItem[];
  children?: ReactNode;
}

export default function PageHero({
  title,
  accentWord,
  subtitle,
  badge,
  breadcrumbs,
  children,
}: PageHeroProps) {
  const { language } = useAppStore();
  const isEn = language === "en";

  return (
    <section
      className={`relative pt-28 pb-12 lg:pt-32 lg:pb-14 overflow-hidden bg-[#F7F5EE] dark:bg-[#08120C] border-b border-[#0F381E]/10 dark:border-white/10 ${
        isEn ? "" : "rtl"
      }`}
    >
      {/* Subtle Botanical Dot Matrix */}
      <div
        className="pointer-events-none absolute inset-0 opacity-35 dark:opacity-15"
        style={{
          backgroundImage:
            "radial-gradient(rgba(15, 56, 30, 0.16) 1px, transparent 1px)",
          backgroundSize: "34px 34px",
        }}
      />
      <div className="pointer-events-none absolute -top-16 -start-16 w-80 h-80 rounded-full bg-[#84CC5C]/18 dark:bg-[#84CC5C]/10 blur-[110px]" />
      <div className="pointer-events-none absolute -bottom-16 end-0 w-96 h-96 rounded-full bg-[#5C8D2E]/12 dark:bg-[#1B4D2E]/25 blur-[120px]" />

      <div className="max-w-[1280px] mx-auto px-5 lg:px-10 relative z-10 text-center flex flex-col items-center">
        {badge && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="inline-flex items-center gap-2.5 mb-5 px-4 py-1.5 rounded-full bg-white dark:bg-[#122318] border border-[#0F381E]/12 dark:border-[#84CC5C]/30 shadow-sm"
          >
            <span className="w-2 h-2 rounded-full bg-[#5C8D2E] dark:bg-[#84CC5C] animate-pulse" />
            <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#0F381E] dark:text-[#84CC5C]">
              {badge}
            </span>
          </motion.div>
        )}

        <motion.h1
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.05 }}
          className="font-serif-editorial text-4xl sm:text-5xl lg:text-[54px] font-extrabold text-[#0F381E] dark:text-white leading-tight tracking-tight max-w-4xl"
        >
          {title}{" "}
          {accentWord && (
            <span className="text-[#5C8D2E] dark:text-[#84CC5C]">{accentWord}</span>
          )}
        </motion.h1>

        {subtitle && (
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-4 text-sm sm:text-base text-[#526458] dark:text-[#A9BCB0] max-w-2xl leading-relaxed"
          >
            {subtitle}
          </motion.p>
        )}

        {children && <div className="mt-6 w-full">{children}</div>}

        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav
            aria-label="Breadcrumb"
            className="mt-6 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/80 dark:bg-[#122318]/80 border border-[#0F381E]/10 dark:border-white/10 text-xs font-bold shadow-sm"
          >
            {breadcrumbs.map((crumb, idx) => {
              const isLast = idx === breadcrumbs.length - 1;
              return (
                <span key={idx} className="inline-flex items-center gap-2">
                  {crumb.href && !isLast ? (
                    <Link
                      href={crumb.href}
                      className="text-[#526458] dark:text-[#A9BCB0] hover:text-[#0F381E] dark:hover:text-[#84CC5C] transition-colors"
                    >
                      {crumb.label}
                    </Link>
                  ) : (
                    <span className="text-[#0F381E] dark:text-[#84CC5C]">{crumb.label}</span>
                  )}
                  {!isLast && (
                    <FiChevronRight
                      className={`w-3.5 h-3.5 text-[#526458] dark:text-[#A9BCB0] ${
                        isEn ? "" : "rotate-180"
                      }`}
                    />
                  )}
                </span>
              );
            })}
          </nav>
        )}
      </div>
    </section>
  );
}
