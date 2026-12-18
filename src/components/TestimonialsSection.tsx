import React from 'react';
import { Star } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { TRANSLATIONS } from '../data/translations';
import { RevealSection } from './RevealSection';

export const TestimonialsSection: React.FC = () => {
  const { language } = useLanguage();
  const t = TRANSLATIONS[language];

  return (
    <section
      id="testimonials"
      className="py-16 sm:py-20 lg:py-24 bg-[#FFFFFF] border-t border-[#1F3A2B]/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <RevealSection>
          <div className="max-w-2xl mb-12">
            <p className="text-sm font-semibold text-[#B87E14] mb-2">
              {t.testimonials.eyebrow}
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1F3A2B] leading-tight mb-4">
              {t.testimonials.heading}
            </h2>
            <p className="text-base text-[#2C2C2C]/80 leading-relaxed">
              {t.testimonials.intro}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {t.testimonials.items.map((item) => (
              <blockquote
                key={item.id}
                className="flex flex-col justify-between bg-[#FAF7F0] rounded-xl border border-[#1F3A2B]/12 p-6 sm:p-7"
              >
                <div>
                  <div
                    className="flex items-center gap-1 mb-4 text-[#D99B26]"
                    aria-label={t.testimonials.starsAria}
                  >
                    {Array.from({ length: 5 }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="w-4 h-4 fill-[#D99B26] text-[#D99B26]"
                        aria-hidden="true"
                      />
                    ))}
                  </div>

                  <p className="text-sm sm:text-base text-[#2C2C2C]/85 leading-relaxed mb-6">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>

                <footer className="pt-4 border-t border-[#1F3A2B]/10">
                  <p className="font-serif text-base font-semibold text-[#1F3A2B]">
                    {item.author}
                  </p>
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[#2C2C2C]/65 mt-1">
                    <span>{item.roleOrContext}</span>
                    <span aria-hidden="true">&middot;</span>
                    <span>{item.location}</span>
                  </div>
                  <p className="text-xs font-medium text-[#B87E14] mt-1">
                    {t.testimonials.orderedLabel}: {item.productOrdered}
                  </p>
                </footer>
              </blockquote>
            ))}
          </div>
        </RevealSection>
      </div>
    </section>
  );
};
