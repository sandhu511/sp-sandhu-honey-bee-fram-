import React from 'react';
import { MessageCircle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { buildWhatsAppUrl } from '../data/farmData';
import { TRANSLATIONS } from '../data/translations';
import { RevealSection } from './RevealSection';

export const BulkOrderBanner: React.FC = () => {
  const { language } = useLanguage();
  const t = TRANSLATIONS[language];
  const wholesaleHref = buildWhatsAppUrl(t.whatsappMessages.wholesaleOrder);

  return (
    <section className="py-14 sm:py-16 lg:py-20 bg-[#1F3A2B] text-[#FAF7F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <RevealSection>
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-[#D99B26] mb-2">
                {t.bulkBanner.eyebrow}
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#FAF7F0] leading-tight mb-3">
                {t.bulkBanner.heading}
              </h2>
              <p className="text-base text-[#FAF7F0]/85 leading-relaxed">
                {t.bulkBanner.description}
              </p>
            </div>

            <div className="shrink-0">
              <a
                href={wholesaleHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-lg bg-[#D99B26] hover:bg-[#B87E14] text-[#162B1F] text-sm sm:text-base font-semibold transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FAF7F0]"
              >
                <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span>{t.bulkBanner.cta}</span>
              </a>
            </div>
          </div>
        </RevealSection>
      </div>
    </section>
  );
};
