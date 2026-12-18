import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { FARM_CONFIG } from '../data/farmData';
import { TRANSLATIONS } from '../data/translations';
import { PhotoFlyingBees } from './FlyingHoneyBees';
import { ImageWithFallback } from './ImageWithFallback';
import { RevealSection } from './RevealSection';

export const AboutFarmSection: React.FC = () => {
  const { language } = useLanguage();
  const t = TRANSLATIONS[language];

  return (
    <section
      id="our-farm"
      className="py-16 sm:py-20 lg:py-24 bg-[#FFFFFF] border-y border-[#1F3A2B]/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <RevealSection>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            {/* Left Side: Authentic Beekeeper Photography + Animated Bees */}
            <div className="lg:col-span-6 flex">
              <div className="relative w-full min-h-[340px] lg:min-h-[480px] rounded-xl overflow-hidden bg-[#F3EFE4] border border-[#1F3A2B]/10">
                <ImageWithFallback
                  src={FARM_CONFIG.aboutFarmImage}
                  alt={t.aboutFarm.imageAlt}
                  fallbackTitle={t.aboutFarm.fallbackTitle}
                  className="w-full h-full object-cover object-center lg:absolute lg:inset-0"
                />
                <PhotoFlyingBees variant="farm" />
              </div>
            </div>

            {/* Right Side: Farm Story */}
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-sm font-semibold text-[#B87E14] mb-2">
                {t.aboutFarm.eyebrow}
              </p>

              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1F3A2B] leading-tight mb-5">
                {t.aboutFarm.heading}
              </h2>

              <div className="space-y-4 text-base text-[#2C2C2C]/85 leading-relaxed mb-8">
                <p>{t.aboutFarm.paragraph1}</p>
                <p>{t.aboutFarm.paragraph2}</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 pt-6 border-t border-[#1F3A2B]/12">
                {t.aboutFarm.pillars.map((pillar) => (
                  <div key={pillar.label}>
                    <p className="text-xs font-medium text-[#2C2C2C]/60 mb-1">
                      {pillar.label}
                    </p>
                    <p className="font-serif text-base font-semibold text-[#1F3A2B] mb-1">
                      {pillar.value}
                    </p>
                    <p className="text-xs text-[#2C2C2C]/75 leading-relaxed">
                      {pillar.note}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </RevealSection>
      </div>
    </section>
  );
};
