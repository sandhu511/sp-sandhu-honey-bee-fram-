import React from 'react';
import { MessageCircle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { buildWhatsAppUrl } from '../data/farmData';
import { TRANSLATIONS } from '../data/translations';

export const FloatingWhatsAppButton: React.FC = () => {
  const { language } = useLanguage();
  const t = TRANSLATIONS[language];
  const href = buildWhatsAppUrl(t.whatsappMessages.floatingOrder);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t.floating.ariaLabel}
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 inline-flex items-center gap-2 h-12 px-4 rounded-full bg-[#1F3A2B] hover:bg-[#162B1F] text-[#FAF7F0] border border-[#D99B26]/65 shadow-lg transition-transform duration-150 hover:scale-[1.03] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D99B26]"
    >
      <MessageCircle className="w-5 h-5 text-[#D99B26] shrink-0" aria-hidden="true" />
      <span className="hidden sm:inline text-sm font-semibold">{t.floating.label}</span>
    </a>
  );
};
