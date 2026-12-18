import React from 'react';
import {
  ArrowDown,
  Droplets,
  HeartPulse,
  MessageCircle,
  ShieldCheck,
  Sprout,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { FARM_CONFIG, buildWhatsAppUrl } from '../data/farmData';
import { TRANSLATIONS } from '../data/translations';
import { HeroFlyingBees } from './FlyingHoneyBees';
import { ImageWithFallback } from './ImageWithFallback';

const TRUST_ICONS: Record<string, React.ReactNode> = {
  'pure-raw': <Droplets className="w-5 h-5 text-[#D99B26]" aria-hidden="true" />,
  'direct-farm': <Sprout className="w-5 h-5 text-[#D99B26]" aria-hidden="true" />,
  'zero-sugar': <ShieldCheck className="w-5 h-5 text-[#D99B26]" aria-hidden="true" />,
  antioxidants: <HeartPulse className="w-5 h-5 text-[#D99B26]" aria-hidden="true" />,
};

export const HeroSection: React.FC = () => {
  const { language } = useLanguage();
  const t = TRANSLATIONS[language];

  const whatsappHeroHref = buildWhatsAppUrl(t.whatsappMessages.heroOrder);

  return (
    <section id="home" className="relative">
      {/* Full-Width Hero Canvas */}
      <div className="relative min-h-[540px] lg:min-h-[640px] flex items-center overflow-hidden bg-[#162B1F]">
        <ImageWithFallback
          src={FARM_CONFIG.heroImage}
          alt={t.hero.imageAlt}
          fallbackTitle={t.hero.fallbackTitle}
          loading="eager"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />

        {/* Measured scrim ensuring 4.5:1+ WCAG AA text contrast across sunlit frames */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#162B1F]/92 via-[#162B1F]/72 to-[#162B1F]/35"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#162B1F]/70 via-transparent to-[#162B1F]/25"
        />

        {/* Animated flying honey bees over the hero apiary photo */}
        <HeroFlyingBees />

        <div className="relative z-20 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
          <div className="max-w-2xl">
            <p className="text-sm font-medium tracking-wide text-[#F3D38C] mb-4">
              {t.hero.eyebrow}
            </p>

            <h1 className="font-serif text-[clamp(2.1rem,4.2vw,3.55rem)] font-bold leading-[1.15] tracking-tight text-[#FAF7F0] mb-5">
              {t.hero.headline}
            </h1>

            <p className="text-base sm:text-lg leading-relaxed text-[#FAF7F0]/90 max-w-xl mb-8">
              {t.hero.subheadline}
            </p>

            <div className="flex flex-wrap items-center gap-3.5">
              <a
                href="#our-honey"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#D99B26] hover:bg-[#B87E14] text-[#162B1F] text-sm sm:text-base font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FAF7F0]"
              >
                <span>{t.hero.exploreCta}</span>
                <ArrowDown className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>

              <a
                href={whatsappHeroHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg border border-[#FAF7F0]/45 bg-[#162B1F]/55 hover:bg-[#1F3A2B] text-[#FAF7F0] text-sm sm:text-base font-medium backdrop-blur-xs transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D99B26]"
              >
                <MessageCircle className="w-4 h-4 text-[#D99B26] shrink-0" aria-hidden="true" />
                <span>{t.hero.whatsappCta}</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Trust Highlights Strip */}
      <div className="bg-[#FFFFFF] border-b border-[#1F3A2B]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-7">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 lg:divide-x lg:divide-[#1F3A2B]/10">
            {t.hero.trustHighlights.map((item) => (
              <div
                key={item.id}
                className="flex items-start gap-3.5 lg:px-6 first:lg:pl-0 last:lg:pr-0"
              >
                <div className="w-10 h-10 rounded-lg bg-[#FAF7F0] border border-[#1F3A2B]/10 flex items-center justify-center shrink-0">
                  {TRUST_ICONS[item.id]}
                </div>
                <div>
                  <h2 className="font-sans text-sm sm:text-base font-semibold text-[#1F3A2B]">
                    {item.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-[#2C2C2C]/75 mt-0.5 leading-snug">
                    {item.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
