import React, { useState } from 'react';
import { Globe, Menu, MessageCircle, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { buildWhatsAppUrl } from '../data/farmData';
import { TRANSLATIONS } from '../data/translations';
import { HexBeeMark } from './RevealSection';

export const Navbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { language, setLanguage } = useLanguage();
  const t = TRANSLATIONS[language];

  const navLinks = [
    { label: t.nav.home, href: '#home' },
    { label: t.nav.ourHoney, href: '#our-honey' },
    { label: t.nav.ourFarm, href: '#our-farm' },
    { label: t.nav.whyPureHoney, href: '#why-pure-honey' },
    { label: t.nav.testimonials, href: '#testimonials' },
    { label: t.nav.contact, href: '#contact' },
  ];

  const whatsappOrderHref = buildWhatsAppUrl(t.whatsappMessages.navbarOrder);

  return (
    <header className="sticky top-0 z-40 bg-[#FAF7F0]/95 backdrop-blur-md border-b border-[#1F3A2B]/12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 lg:h-20 flex items-center justify-between gap-3 lg:gap-6">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#home"
          className="flex items-center gap-2.5 text-[#1F3A2B] hover:text-[#B87E14] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D99B26] rounded"
        >
          <HexBeeMark className="w-7 h-7 text-[#1F3A2B] shrink-0" />
          <span className="font-serif text-sm sm:text-base lg:text-lg font-bold tracking-tight whitespace-nowrap shrink-0">
            {t.brandName}
          </span>
        </a>

        {/* Zone 2: Clean Single-Line Navigation Links */}
        <nav
          aria-label={t.nav.primaryNavLabel}
          className="hidden xl:flex items-center gap-5 text-sm font-medium text-[#2C2C2C]/85"
        >
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative py-1 whitespace-nowrap shrink-0 hover:text-[#1F3A2B] transition-colors after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-0 after:bg-[#D99B26] after:transition-all after:duration-200 hover:after:w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D99B26] rounded"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Language Switcher + WhatsApp CTA + Mobile Menu */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          {/* English / Punjabi Language Switcher */}
          <div
            role="group"
            aria-label="Language selection"
            className="inline-flex items-center p-0.5 rounded-lg bg-[#F3EFE4] border border-[#1F3A2B]/15"
          >
            <span className="hidden sm:inline-flex items-center pl-2 pr-1 text-[#1F3A2B]/70">
              <Globe className="w-3.5 h-3.5" aria-hidden="true" />
            </span>
            <button
              type="button"
              onClick={() => setLanguage('en')}
              aria-pressed={language === 'en'}
              className={`px-2 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D99B26] ${
                language === 'en'
                  ? 'bg-[#1F3A2B] text-[#FAF7F0]'
                  : 'text-[#2C2C2C]/75 hover:text-[#1F3A2B]'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLanguage('pa')}
              aria-pressed={language === 'pa'}
              className={`px-2 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D99B26] ${
                language === 'pa'
                  ? 'bg-[#1F3A2B] text-[#FAF7F0]'
                  : 'text-[#2C2C2C]/75 hover:text-[#1F3A2B]'
              }`}
            >
              ਪੰਜਾਬੀ
            </button>
          </div>

          <a
            href={whatsappOrderHref}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-2 px-3.5 lg:px-4 py-2.5 rounded-lg bg-[#D99B26] hover:bg-[#B87E14] text-[#162B1F] text-sm font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F3A2B]"
          >
            <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{t.nav.orderWhatsApp}</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileMenuOpen ? t.nav.closeMenu : t.nav.openMenu}
            className="xl:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#1F3A2B]/15 text-[#1F3A2B] hover:bg-[#F3EFE4] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D99B26]"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          className="xl:hidden border-t border-[#1F3A2B]/10 bg-[#FAF7F0] px-4 py-4 space-y-1"
        >
          <nav aria-label={t.nav.mobileNavLabel} className="flex flex-col space-y-1">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2.5 rounded-lg text-base font-medium text-[#2C2C2C] hover:bg-[#F3EFE4] hover:text-[#1F3A2B] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="pt-3 border-t border-[#1F3A2B]/10 sm:hidden">
            <a
              href={whatsappOrderHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-[#D99B26] hover:bg-[#B87E14] text-[#162B1F] text-sm font-semibold transition-colors whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{t.nav.orderWhatsApp}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
