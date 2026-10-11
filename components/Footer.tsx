import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useAppStore } from '@/store';
import { translations } from '@/lib/translations';
import api from '@/lib/api';

const Footer = () => {
  const { language } = useAppStore();
  const [categories, setCategories] = useState<{ id: string; order: number; slug: string; label: string }[]>([]);
  const t = translations[language];
  const isEn = language === 'en';

  useEffect(() => {
    (async () => {
      try {
        const res = await api.get('/categories');
        const data = res.data?.data || res.data || [];
        if (Array.isArray(data)) {
          const slugToKey: Record<string, string> = {
            herbs: t.nav.herbs,
            spices: t.nav.spices,
            seeds: t.nav.seeds,
            'dried-flowers': t.nav.driedFlowers,
            'herbal-teas': t.nav.herbalTeas,
            botanicals: t.nav.botanicals,
          };
          setCategories(
            data
              .filter((c: any) => c.is_active !== false)
              .map((c: any) => ({
                id: c._id || c.id,
                order: c.order ?? 0,
                slug: c.slug,
                label: slugToKey[c.slug] || (language === 'en' ? c.name_en : c.name_ar),
              }))
              .sort((a: any, b: any) => a.order - b.order)
          );
        }
      } catch {
        // fallback silently
      }
    })();
  }, [language, t.nav]);
  
  const footerText = {
    intro: isEn
        ? 'Kingdom Spices Herbs — Leading exporter of sustainably sourced organic medicinal herbs, spices, legumes, and seeds to markets worldwide.'
        : 'كينجدوم سبايسز هيربس — مُصدر رائد للأعشاب الطبية والبهارات والبذور العضوية المستخرجة بطرق مستدامة إلى الأسواق العالمية.',
    products: isEn ? 'Our Products' : 'منتجاتنا',
    company: isEn ? 'Company' : 'الشركة',
    contact: isEn ? 'Contact Us' : 'اتصل بنا',
    rights: isEn ? 'All Rights Reserved.' : 'جميع الحقوق محفوظة.',
    terms: isEn ? 'Terms of Service' : 'شروط الخدمة',
    privacy: isEn ? 'Privacy Policy' : 'سياسة الخصوصية',
  };

  const quickLinks = [
    { href: '/', label: t.nav.home },
    { href: '/about', label: t.nav.about },
    { href: '/certificates', label: t.nav.certificates },
    { href: '/catalog', label: t.nav.catalog },
    { href: '/team', label: t.nav.team },
  ];

  return (
    <footer className={`w-full bg-surface-container-lowest border-t border-outline-variant/30 ${language === 'ar' ? 'rtl' : ''}`}>
      <div className="max-w-[1240px] mx-auto px-6 lg:px-12 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-14 border-b border-outline-variant/30">
          
          <div className="lg:col-span-4 flex flex-col pr-4">
            <Link href="/" className="flex items-center gap-3 text-decoration-none mb-6">
              <img
                src="/assets/images/header-logo.png"
                alt="Kingdom Spices Herbs"
                className="h-10 w-auto object-contain"
                onError={(e) => {
                  (e.target as HTMLElement).style.display = 'none';
                }}
              />
              <span className="font-headline-sm text-2xl tracking-tight text-primary font-bold">
                Kingdom Spices
              </span>
            </Link>
            <p className="font-body-md text-[15px] text-on-surface-variant leading-relaxed max-w-sm mb-4">
              {footerText.intro}
            </p>
            <div className="text-xs text-outline font-semibold">
              📍 123 Spice Avenue, Suite 456, Portland, OR 97201, USA
            </div>
          </div>

          <div className="lg:col-span-3 lg:col-start-6 space-y-6">
            <span className="font-headline-sm text-lg font-bold text-primary block">
              {footerText.products}
            </span>
            <ul className="space-y-3 font-body-md text-[15px]">
              {categories.map((cat) => (
                <li key={cat.slug}>
                  <Link href={`/products?category=${cat.id}`} className="text-on-surface-variant hover:text-secondary cursor-pointer transition-colors">
                    {cat.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-6">
            <span className="font-headline-sm text-lg font-bold text-primary block">
              {footerText.company}
            </span>
            <ul className="space-y-3 font-body-md text-[15px]">
              {quickLinks.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-on-surface-variant hover:text-secondary cursor-pointer transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-6">
            <span className="font-headline-sm text-lg font-bold text-primary block">
              {footerText.contact}
            </span>
            <div className="space-y-3 font-body-md text-[15px] text-on-surface-variant">
              <a href="mailto:info@kingdomspicesherbs.com" className="block hover:text-secondary transition-colors select-all">info@kingdomspicesherbs.com</a>
              <a href="tel:+18005551234" className="block hover:text-secondary transition-colors select-all">+1 (800) 555-1234</a>
              <a href="https://wa.me/2001021500622" target="_blank" rel="noopener noreferrer" className="block text-secondary font-bold hover:underline transition-colors mt-2">WhatsApp Direct</a>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 font-body-sm text-[13px] text-on-surface-variant">
          <div>© {new Date().getFullYear()} Kingdom Spices Herbs (Themex Garden Edition). {footerText.rights}</div>
          <div className="flex flex-wrap items-center gap-6">
            <Link href="#" className="hover:text-primary transition-colors">{footerText.privacy}</Link>
            <Link href="#" className="hover:text-primary transition-colors">{footerText.terms}</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
