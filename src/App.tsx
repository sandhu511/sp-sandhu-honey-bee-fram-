import { useEffect, useState } from 'react';
import { AboutFarmSection } from './components/AboutFarmSection';
import { BulkOrderBanner } from './components/BulkOrderBanner';
import { ContactFooterSection } from './components/ContactFooterSection';
import { FloatingWhatsAppButton } from './components/FloatingWhatsAppButton';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { OwnerAdminPanel } from './components/OwnerAdminPanel';
import { ProductsSection } from './components/ProductsSection';
import { PurityProcessSection } from './components/PurityProcessSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { LanguageProvider } from './context/LanguageContext';

function isAdminLocation(): boolean {
  if (typeof window === 'undefined') return false;
  const path = window.location.pathname.replace(/\/+$/, '').toLowerCase();
  const hash = window.location.hash.toLowerCase();
  return path === '/admin' || hash === '#admin';
}

export default function App() {
  const [adminOpen, setAdminOpen] = useState<boolean>(() => isAdminLocation());

  useEffect(() => {
    const syncAdminRoute = () => {
      setAdminOpen(isAdminLocation());
    };
    window.addEventListener('hashchange', syncAdminRoute);
    window.addEventListener('popstate', syncAdminRoute);
    return () => {
      window.removeEventListener('hashchange', syncAdminRoute);
      window.removeEventListener('popstate', syncAdminRoute);
    };
  }, []);

  const handleOpenAdmin = () => {
    setAdminOpen(true);
    if (typeof window !== 'undefined' && !isAdminLocation()) {
      window.history.pushState(null, '', '/admin');
    }
  };

  const handleCloseAdmin = () => {
    setAdminOpen(false);
    if (typeof window !== 'undefined') {
      window.history.replaceState(null, '', '/');
    }
  };

  return (
    <LanguageProvider>
      {adminOpen ? (
        <OwnerAdminPanel isOpen={true} onClose={handleCloseAdmin} />
      ) : (
        <div className="min-h-screen flex flex-col bg-[#FAF7F0] text-[#2C2C2C]">
          <Navbar />
          <main className="flex-1">
            <HeroSection />
            <ProductsSection />
            <AboutFarmSection />
            <PurityProcessSection />
            <TestimonialsSection />
            <BulkOrderBanner />
            <ContactFooterSection onOpenOwnerAdmin={handleOpenAdmin} />
          </main>
          <FloatingWhatsAppButton />
        </div>
      )}
    </LanguageProvider>
  );
}
