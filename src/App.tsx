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

function isAdminHash(): boolean {
  if (typeof window === 'undefined') return false;
  return window.location.hash.toLowerCase() === '#admin';
}

export default function App() {
  const [adminOpen, setAdminOpen] = useState<boolean>(() => isAdminHash());

  useEffect(() => {
    const onHashChange = () => {
      if (isAdminHash()) {
        setAdminOpen(true);
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleOpenAdmin = () => {
    setAdminOpen(true);
    if (typeof window !== 'undefined' && !isAdminHash()) {
      window.history.replaceState(null, '', '#admin');
    }
  };

  const handleCloseAdmin = () => {
    setAdminOpen(false);
    if (typeof window !== 'undefined' && isAdminHash()) {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
  };

  return (
    <LanguageProvider>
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
        <OwnerAdminPanel isOpen={adminOpen} onClose={handleCloseAdmin} />
      </div>
    </LanguageProvider>
  );
}
