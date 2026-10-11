import Navbar from './Navbar';
import Footer from './Footer';
import Head from 'next/head';
import { PageTransition } from './Motion';
import FloatingWhatsApp from './FloatingWhatsApp';
import GoToTop from './GoToTop';

interface LayoutProps {
  children: React.ReactNode;
  title?: string;
  description?: string;
}

const Layout = ({ children, title, description }: LayoutProps) => {
  const defaultTitle = 'Kingdom Spices Herbs — Organic Herbs, Spices & Seeds Exporter';
  const defaultDescription = 'Exporting certified organic herbs, spices, and seeds worldwide. Grown with care, processed to international standards. Themex Garden Edition.';

  return (
    <>
      <Head>
        <title>{title ? `${title} | Kingdom Spices Herbs` : defaultTitle}</title>
        <meta name="description" content={description || defaultDescription} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/assets/images/favicon.png" />
      </Head>
      <div className="min-h-screen flex flex-col font-sans bg-background text-on-surface">
        <Navbar />
        <main className="flex-grow">
          <PageTransition>{children}</PageTransition>
        </main>
        <Footer />
        <FloatingWhatsApp />
        <GoToTop />
      </div>
    </>
  );
};

export default Layout;
