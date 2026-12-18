import React, { useState } from 'react';
import {
  CheckCircle2,
  Droplets,
  HeartPulse,
  MessageCircle,
  ShieldCheck,
  Sprout,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import {
  HONEY_PRODUCTS,
  HoneyProduct,
  WeightOption,
  buildWhatsAppUrl,
} from '../data/farmData';
import { addOrder } from '../data/ordersStore';
import { TRANSLATIONS } from '../data/translations';
import { PhotoFlyingBees } from './FlyingHoneyBees';
import { ImageWithFallback } from './ImageWithFallback';
import { RevealSection } from './RevealSection';

const PURITY_ICONS: Record<string, React.ReactNode> = {
  unprocessed: <Droplets className="w-5 h-5 text-[#1F3A2B]" aria-hidden="true" />,
  'direct-hives': <Sprout className="w-5 h-5 text-[#1F3A2B]" aria-hidden="true" />,
  'no-additives': <ShieldCheck className="w-5 h-5 text-[#1F3A2B]" aria-hidden="true" />,
  'authentic-taste': <HeartPulse className="w-5 h-5 text-[#1F3A2B]" aria-hidden="true" />,
};

interface ProductCardProps {
  product: HoneyProduct;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const [selectedWeight, setSelectedWeight] = useState<WeightOption>('500g');
  const { language } = useLanguage();
  const t = TRANSLATIONS[language];
  const localizedProduct = t.productsSection.products[product.id];

  const activeVariant =
    product.variants.find((v) => v.weight === selectedWeight) ?? product.variants[0];

  const displayName = localizedProduct?.name ?? product.name;
  const displaySubtitle = localizedProduct?.subtitle ?? product.subtitle;
  const displayFloralOrigin = localizedProduct?.floralOrigin ?? product.floralOrigin;
  const displayDescription = localizedProduct?.description ?? product.description;
  const displayImageAlt = localizedProduct?.imageAlt ?? product.imageAlt;

  const whatsappHref = buildWhatsAppUrl(
    t.whatsappMessages.productOrder(
      displayName,
      t.productsSection.weightLabels[selectedWeight],
      activeVariant.priceInr,
    ),
  );

  return (
    <article className="group flex flex-col w-full bg-[#FFFFFF] rounded-xl border border-[#1F3A2B]/12 overflow-hidden transition-transform duration-200 hover:-translate-y-0.5">
      {/* Uniform 4:3 Product Image Container with animated flying honey bees */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F3EFE4]">
        <ImageWithFallback
          src={product.image}
          alt={displayImageAlt}
          fallbackTitle={displayName}
          className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
        />
        <PhotoFlyingBees variant="product" />
      </div>

      {/* Card Body */}
      <div className="flex flex-col flex-1 p-5 sm:p-6">
        <div className="flex items-center gap-2 text-xs font-medium text-[#2C2C2C]/65 mb-2">
          <span>{displaySubtitle}</span>
          <span aria-hidden="true">&middot;</span>
          <span className="truncate">{displayFloralOrigin}</span>
        </div>

        <h3 className="font-serif text-xl font-semibold text-[#1F3A2B] leading-snug mb-2.5">
          {displayName}
        </h3>

        <p className="text-sm leading-relaxed text-[#2C2C2C]/80 mb-5 flex-1">
          {displayDescription}
        </p>

        {/* Weight Selector & Dynamic INR Price */}
        <div className="pt-4 border-t border-[#1F3A2B]/10 space-y-4">
          <div className="flex items-center justify-between gap-3">
            <div
              role="group"
              aria-label={t.productsSection.weightAriaLabel(displayName)}
              className="inline-flex items-center gap-1 p-1 rounded-lg bg-[#FAF7F0] border border-[#1F3A2B]/10"
            >
              {product.variants.map((variant) => {
                const isActive = variant.weight === selectedWeight;
                return (
                  <button
                    key={variant.weight}
                    type="button"
                    onClick={() => setSelectedWeight(variant.weight)}
                    aria-pressed={isActive}
                    className={`px-2.5 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D99B26] ${
                      isActive
                        ? 'bg-[#1F3A2B] text-[#FAF7F0]'
                        : 'text-[#2C2C2C]/75 hover:text-[#1F3A2B] hover:bg-[#F3EFE4]'
                    }`}
                  >
                    {t.productsSection.weightLabels[variant.weight]}
                  </button>
                );
              })}
            </div>

            <div className="text-right shrink-0">
              <span className="font-sans text-lg font-bold text-[#1F3A2B] tabular-nums">
                ₹{activeVariant.priceInr}
              </span>
            </div>
          </div>

          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              addOrder({
                productName: displayName,
                weight: selectedWeight,
                quantity: 1,
                unitPriceInr: activeVariant.priceInr,
                totalAmountInr: activeVariant.priceInr,
                source: 'whatsapp_button',
                orderStatus: 'new',
                paymentStatus: 'pending',
                paymentMethod: 'pending',
                notes: `Initiated via WhatsApp order button (${selectedWeight})`,
              })
            }
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-[#D99B26] hover:bg-[#B87E14] text-[#162B1F] text-sm font-semibold transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F3A2B]"
          >
            <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>
              {product.isBulkSpecial
                ? t.productsSection.bulkOrderButton
                : t.productsSection.orderButton}
            </span>
          </a>
        </div>
      </div>
    </article>
  );
};

const PurityFocusPanel: React.FC = () => {
  const { language } = useLanguage();
  const t = TRANSLATIONS[language];
  const purity = t.productsSection.purityFocus;

  const purityInquiryHref = buildWhatsAppUrl(t.whatsappMessages.purityOrder);

  return (
    <aside className="flex flex-col justify-between w-full bg-[#FFFFFF] rounded-xl border border-[#1F3A2B]/12 p-6 sm:p-8 lg:p-9">
      <div>
        <p className="text-xs sm:text-sm font-semibold text-[#B87E14] mb-2">
          {purity.eyebrow}
        </p>

        <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#1F3A2B] leading-snug mb-3.5">
          {purity.title}
        </h3>

        <p className="text-sm sm:text-base text-[#2C2C2C]/85 leading-relaxed mb-7">
          {purity.lead}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
          {purity.highlights.map((item) => (
            <div
              key={item.id}
              className="flex items-start gap-3.5 rounded-lg bg-[#FAF7F0] border border-[#1F3A2B]/10 p-4"
            >
              <div className="w-9 h-9 rounded-lg bg-[#FFFFFF] border border-[#1F3A2B]/10 flex items-center justify-center shrink-0">
                {PURITY_ICONS[item.id]}
              </div>
              <div>
                <h4 className="font-sans text-sm font-semibold text-[#1F3A2B] mb-1">
                  {item.title}
                </h4>
                <p className="text-xs sm:text-sm text-[#2C2C2C]/75 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-7 pt-5 border-t border-[#1F3A2B]/10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center gap-2 text-xs sm:text-sm font-medium text-[#1F3A2B]">
          <CheckCircle2 className="w-4 h-4 text-[#B87E14] shrink-0" aria-hidden="true" />
          <span>{purity.guaranteeNote}</span>
        </div>

        <a
          href={purityInquiryHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-[#1F3A2B]/25 hover:border-[#1F3A2B] hover:bg-[#FAF7F0] text-[#1F3A2B] text-sm font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D99B26]"
        >
          <MessageCircle className="w-4 h-4 text-[#B87E14] shrink-0" aria-hidden="true" />
          <span>{purity.askOrOrderButton}</span>
        </a>
      </div>
    </aside>
  );
};

export const ProductsSection: React.FC = () => {
  const { language } = useLanguage();
  const t = TRANSLATIONS[language];

  return (
    <section id="our-honey" className="py-16 sm:py-20 lg:py-24 bg-[#FAF7F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <RevealSection>
          <div className="max-w-2xl mb-12">
            <p className="text-sm font-semibold text-[#B87E14] mb-2">
              {t.productsSection.eyebrow}
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1F3A2B] leading-tight mb-4">
              {t.productsSection.heading}
            </h2>
            <p className="text-base text-[#2C2C2C]/80 leading-relaxed">
              {t.productsSection.subcopy}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
            <div className="lg:col-span-5 xl:col-span-4 flex">
              {HONEY_PRODUCTS.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
            <div className="lg:col-span-7 xl:col-span-8 flex">
              <PurityFocusPanel />
            </div>
          </div>
        </RevealSection>
      </div>
    </section>
  );
};
