import React from 'react';
import { Flower2, PackageCheck, Snowflake } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { TRANSLATIONS } from '../data/translations';
import { RevealSection } from './RevealSection';

const STEP_ICONS: Record<string, React.ReactNode> = {
  '01': <Flower2 className="w-5 h-5 text-[#1F3A2B]" aria-hidden="true" />,
  '02': <Snowflake className="w-5 h-5 text-[#1F3A2B]" aria-hidden="true" />,
  '03': <PackageCheck className="w-5 h-5 text-[#1F3A2B]" aria-hidden="true" />,
};

export const PurityProcessSection: React.FC = () => {
  const { language } = useLanguage();
  const t = TRANSLATIONS[language];

  return (
    <section id="why-pure-honey" className="py-16 sm:py-20 lg:py-24 bg-[#FAF7F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <RevealSection>
          <div className="max-w-2xl mb-12">
            <p className="text-sm font-semibold text-[#B87E14] mb-2">
              {t.purityProcess.eyebrow}
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1F3A2B] leading-tight mb-4">
              {t.purityProcess.heading}
            </h2>
            <p className="text-base text-[#2C2C2C]/80 leading-relaxed">
              {t.purityProcess.intro}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {t.purityProcess.steps.map((step, index) => (
              <div
                key={step.number}
                className="relative flex flex-col bg-[#FFFFFF] rounded-xl border border-[#1F3A2B]/12 p-6 sm:p-7"
              >
                <div className="flex items-center justify-between gap-4 pb-5 mb-5 border-b border-[#1F3A2B]/10">
                  <span className="font-serif text-3xl font-bold text-[#D99B26] tabular-nums">
                    {step.number}
                  </span>
                  <div className="w-10 h-10 rounded-lg bg-[#FAF7F0] border border-[#1F3A2B]/10 flex items-center justify-center shrink-0">
                    {STEP_ICONS[step.number]}
                  </div>
                </div>

                <h3 className="font-serif text-xl font-semibold text-[#1F3A2B] mb-2">
                  {step.title}
                </h3>

                <p className="text-sm font-medium text-[#1F3A2B]/85 mb-3">
                  {step.summary}
                </p>

                <p className="text-sm text-[#2C2C2C]/75 leading-relaxed">
                  {step.detail}
                </p>

                {index < t.purityProcess.steps.length - 1 && (
                  <div
                    aria-hidden="true"
                    className="hidden md:block absolute top-11 -right-4 w-4 h-[1px] bg-[#1F3A2B]/20"
                  />
                )}
              </div>
            ))}
          </div>
        </RevealSection>
      </div>
    </section>
  );
};
