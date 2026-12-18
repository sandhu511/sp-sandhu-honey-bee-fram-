import React, { useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Instagram,
  Lock,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { ADMIN_TRANSLATIONS } from '../data/adminTranslations';
import { FARM_CONFIG, HONEY_PRODUCTS, buildWhatsAppUrl } from '../data/farmData';
import {
  addOrder,
  getRemainingDailyInquiries,
  recordDailyInquirySubmission,
} from '../data/ordersStore';
import { TRANSLATIONS } from '../data/translations';
import { HexBeeMark, RevealSection } from './RevealSection';

interface ContactFooterSectionProps {
  onOpenOwnerAdmin?: () => void;
}

interface InquiryFormValues {
  name: string;
  phone: string;
  productInterest: string;
  message: string;
}

interface InquiryErrors {
  name?: string;
  phone?: string;
  message?: string;
}

export const ContactFooterSection: React.FC<ContactFooterSectionProps> = ({
  onOpenOwnerAdmin,
}) => {
  const { language } = useLanguage();
  const t = TRANSLATIONS[language];
  const at = ADMIN_TRANSLATIONS[language];

  const productOptions = useMemo(
    () => [
      ...HONEY_PRODUCTS.map(
        (p) => t.productsSection.products[p.id]?.name ?? p.name,
      ),
      t.contact.bulkOption,
      t.contact.giftingOption,
    ],
    [t],
  );

  const [formValues, setFormValues] = useState<InquiryFormValues>({
    name: '',
    phone: '',
    productInterest: productOptions[0],
    message: '',
  });
  const [errors, setErrors] = useState<InquiryErrors>({});
  const [submittedInquiry, setSubmittedInquiry] =
    useState<InquiryFormValues | null>(null);
  const [remainingToday, setRemainingToday] = useState<number>(() =>
    getRemainingDailyInquiries(),
  );
  const [limitError, setLimitError] = useState<string>('');

  useEffect(() => {
    setFormValues((prev) => ({
      ...prev,
      productInterest: productOptions.includes(prev.productInterest)
        ? prev.productInterest
        : productOptions[0],
    }));
  }, [productOptions]);

  const validate = (values: InquiryFormValues): InquiryErrors => {
    const nextErrors: InquiryErrors = {};
    if (!values.name.trim()) {
      nextErrors.name = t.contact.validation.nameRequired;
    }
    const digitsOnly = values.phone.replace(/\D/g, '');
    if (digitsOnly.length < 10) {
      nextErrors.phone = t.contact.validation.phoneInvalid;
    }
    if (!values.message.trim() || values.message.trim().length < 6) {
      nextErrors.message = t.contact.validation.messageRequired;
    }
    return nextErrors;
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (getRemainingDailyInquiries() <= 0) {
      setRemainingToday(0);
      setLimitError(t.contact.dailyLimitReached);
      return;
    }

    const validationErrors = validate(formValues);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setLimitError('');
    setSubmittedInquiry({ ...formValues });

    const nextRemaining = recordDailyInquirySubmission();
    setRemainingToday(nextRemaining);

    const msgLower = formValues.message.toLowerCase();
    const is1kg = msgLower.includes('1kg') || msgLower.includes('1 kg') || msgLower.includes('1 ਕਿਲੋ');
    const isBulk =
      formValues.productInterest === t.contact.bulkOption ||
      formValues.productInterest === t.contact.giftingOption ||
      msgLower.includes('bulk');
    const weight = isBulk ? 'Bulk' : is1kg ? '1kg' : '500g';
    const unitPriceInr = isBulk ? 0 : is1kg ? 600 : 400;

    addOrder({
      customerName: formValues.name.trim(),
      customerPhone: formValues.phone.trim(),
      productName: formValues.productInterest,
      weight,
      quantity: 1,
      unitPriceInr,
      totalAmountInr: unitPriceInr,
      source: 'inquiry_form',
      orderStatus: 'new',
      paymentStatus: 'pending',
      paymentMethod: 'pending',
      notes: formValues.message.trim(),
    });
  };

  const handleResetInquiry = () => {
    setSubmittedInquiry(null);
    setRemainingToday(getRemainingDailyInquiries());
    setLimitError('');
    setFormValues({
      name: '',
      phone: '',
      productInterest: productOptions[0],
      message: '',
    });
  };

  const directWhatsAppHref = buildWhatsAppUrl(t.whatsappMessages.directContact);

  const submittedWhatsAppHref = submittedInquiry
    ? buildWhatsAppUrl(
        `${t.contact.submitted.whatsAppHeader}\n${t.contact.fullNameLabel}: ${submittedInquiry.name.trim()}\n${t.contact.submitted.phoneLabel}: ${submittedInquiry.phone.trim()}\n${t.contact.submitted.interestLabel}: ${submittedInquiry.productInterest}\n${t.contact.submitted.messageLabel}: ${submittedInquiry.message.trim()}`,
      )
    : directWhatsAppHref;

  return (
    <>
      {/* Contact & Inquiry Section */}
      <section id="contact" className="py-16 sm:py-20 lg:py-24 bg-[#FAF7F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealSection>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
              {/* Left Column: Direct Contact Details */}
              <div className="lg:col-span-5 space-y-8">
                <div>
                  <p className="text-sm font-semibold text-[#B87E14] mb-2">
                    {t.contact.eyebrow}
                  </p>
                  <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1F3A2B] leading-tight mb-4">
                    {t.contact.heading}
                  </h2>
                  <p className="text-base text-[#2C2C2C]/80 leading-relaxed">
                    {t.contact.intro}
                  </p>
                </div>

                {/* Direct Action Buttons */}
                <div className="flex flex-wrap gap-3">
                  <a
                    href={`tel:+${FARM_CONFIG.whatsappNumberE164}`}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#1F3A2B] hover:bg-[#162B1F] text-[#FAF7F0] text-sm font-semibold transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D99B26]"
                  >
                    <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>
                      {t.contact.callLabel} {FARM_CONFIG.displayPhone}
                    </span>
                  </a>

                  <a
                    href={directWhatsAppHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#D99B26] hover:bg-[#B87E14] text-[#162B1F] text-sm font-semibold transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F3A2B]"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{t.contact.whatsappChat}</span>
                  </a>
                </div>

                {/* Farm Metadata List */}
                <dl className="space-y-4 pt-6 border-t border-[#1F3A2B]/12 text-sm">
                  <div className="flex items-start gap-3">
                    <MapPin
                      className="w-5 h-5 text-[#B87E14] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="font-semibold text-[#1F3A2B]">
                        {t.contact.farmLocationLabel}
                      </dt>
                      <dd className="text-[#2C2C2C]/80 mt-0.5">
                        {t.contact.farmLocationValue}
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock
                      className="w-5 h-5 text-[#B87E14] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="font-semibold text-[#1F3A2B]">
                        {t.contact.businessHoursLabel}
                      </dt>
                      <dd className="text-[#2C2C2C]/80 mt-0.5">
                        {t.contact.businessHoursValue}
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Instagram
                      className="w-5 h-5 text-[#B87E14] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="font-semibold text-[#1F3A2B]">
                        {t.contact.instagramLabel}
                      </dt>
                      <dd className="mt-0.5">
                        <a
                          href={FARM_CONFIG.instagramUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[#1F3A2B] underline underline-offset-4 decoration-[#D99B26] hover:text-[#B87E14] transition-colors"
                        >
                          {FARM_CONFIG.instagramHandle}
                        </a>
                      </dd>
                    </div>
                  </div>
                </dl>
              </div>

              {/* Right Column: Validated Inquiry Form */}
              <div className="lg:col-span-7 bg-[#FFFFFF] rounded-xl border border-[#1F3A2B]/12 p-6 sm:p-8 lg:p-10">
                {submittedInquiry ? (
                  <div className="space-y-5" role="status" aria-live="polite">
                    <div className="flex items-start gap-3.5">
                      <CheckCircle2
                        className="w-7 h-7 text-[#1F3A2B] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <div>
                        <h3 className="font-serif text-2xl font-bold text-[#1F3A2B]">
                          {t.contact.submitted.title}
                        </h3>
                        <p className="text-sm text-[#2C2C2C]/80 mt-1">
                          {t.contact.submitted.subtitle(submittedInquiry.name)}
                        </p>
                      </div>
                    </div>

                    <div className="rounded-lg bg-[#FAF7F0] border border-[#1F3A2B]/10 p-4 text-sm space-y-1.5">
                      <p>
                        <span className="font-semibold text-[#1F3A2B]">
                          {t.contact.submitted.phoneLabel}:
                        </span>{' '}
                        <span className="tabular-nums">{submittedInquiry.phone}</span>
                      </p>
                      <p>
                        <span className="font-semibold text-[#1F3A2B]">
                          {t.contact.submitted.interestLabel}:
                        </span>{' '}
                        {submittedInquiry.productInterest}
                      </p>
                      <p>
                        <span className="font-semibold text-[#1F3A2B]">
                          {t.contact.submitted.messageLabel}:
                        </span>{' '}
                        {submittedInquiry.message}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 pt-1">
                      <a
                        href={submittedWhatsAppHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#D99B26] hover:bg-[#B87E14] text-[#162B1F] text-sm font-semibold transition-colors whitespace-nowrap"
                      >
                        <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>{t.contact.submitted.sendWhatsApp}</span>
                      </a>

                      {remainingToday > 0 ? (
                        <button
                          type="button"
                          onClick={handleResetInquiry}
                          className="px-4 py-3 rounded-lg border border-[#1F3A2B]/20 text-sm font-medium text-[#1F3A2B] hover:bg-[#FAF7F0] transition-colors whitespace-nowrap"
                        >
                          {t.contact.submitted.submitAnother}
                        </button>
                      ) : (
                        <p className="text-xs font-medium text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2">
                          {t.contact.dailyLimitNote(0)}
                        </p>
                      )}
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-5">
                    <div>
                      <h3 className="font-serif text-2xl font-bold text-[#1F3A2B]">
                        {t.contact.formTitle}
                      </h3>
                      <p className="text-sm text-[#2C2C2C]/75 mt-1">
                        {t.contact.formSubtitle}
                      </p>
                      <p
                        className={`mt-2.5 text-xs font-medium px-3 py-2 rounded-lg border ${
                          remainingToday === 0
                            ? 'bg-rose-50 text-rose-900 border-rose-200'
                            : 'bg-[#FAF7F0] text-[#1F3A2B]/80 border-[#1F3A2B]/12'
                        }`}
                      >
                        {t.contact.dailyLimitNote(remainingToday)}
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="inquiry-name"
                          className="block text-sm font-medium text-[#1F3A2B] mb-1.5"
                        >
                          {t.contact.fullNameLabel}
                        </label>
                        <input
                          id="inquiry-name"
                          type="text"
                          value={formValues.name}
                          onChange={(e) => {
                            setFormValues((prev) => ({ ...prev, name: e.target.value }));
                            if (errors.name) {
                              setErrors((prev) => ({ ...prev, name: undefined }));
                            }
                          }}
                          placeholder={t.contact.fullNamePlaceholder}
                          aria-invalid={Boolean(errors.name)}
                          className="w-full px-3.5 py-2.5 rounded-lg border border-[#1F3A2B]/20 bg-[#FAF7F0]/55 text-sm text-[#2C2C2C] placeholder:text-[#2C2C2C]/45 focus:outline-none focus:ring-2 focus:ring-[#D99B26] focus:border-[#D99B26]"
                        />
                        {errors.name && (
                          <p className="text-xs text-red-700 mt-1" role="alert">
                            {errors.name}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="inquiry-phone"
                          className="block text-sm font-medium text-[#1F3A2B] mb-1.5"
                        >
                          {t.contact.phoneLabel}
                        </label>
                        <input
                          id="inquiry-phone"
                          type="tel"
                          value={formValues.phone}
                          onChange={(e) => {
                            setFormValues((prev) => ({ ...prev, phone: e.target.value }));
                            if (errors.phone) {
                              setErrors((prev) => ({ ...prev, phone: undefined }));
                            }
                          }}
                          placeholder={t.contact.phonePlaceholder}
                          aria-invalid={Boolean(errors.phone)}
                          className="w-full px-3.5 py-2.5 rounded-lg border border-[#1F3A2B]/20 bg-[#FAF7F0]/55 text-sm text-[#2C2C2C] placeholder:text-[#2C2C2C]/45 tabular-nums focus:outline-none focus:ring-2 focus:ring-[#D99B26] focus:border-[#D99B26]"
                        />
                        {errors.phone && (
                          <p className="text-xs text-red-700 mt-1" role="alert">
                            {errors.phone}
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="inquiry-product"
                        className="block text-sm font-medium text-[#1F3A2B] mb-1.5"
                      >
                        {t.contact.productInterestLabel}
                      </label>
                      <select
                        id="inquiry-product"
                        value={formValues.productInterest}
                        onChange={(e) =>
                          setFormValues((prev) => ({
                            ...prev,
                            productInterest: e.target.value,
                          }))
                        }
                        className="w-full px-3.5 py-2.5 rounded-lg border border-[#1F3A2B]/20 bg-[#FAF7F0]/55 text-sm text-[#2C2C2C] focus:outline-none focus:ring-2 focus:ring-[#D99B26] focus:border-[#D99B26]"
                      >
                        {productOptions.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="inquiry-message"
                        className="block text-sm font-medium text-[#1F3A2B] mb-1.5"
                      >
                        {t.contact.messageLabel}
                      </label>
                      <textarea
                        id="inquiry-message"
                        rows={4}
                        value={formValues.message}
                        onChange={(e) => {
                          setFormValues((prev) => ({ ...prev, message: e.target.value }));
                          if (errors.message) {
                            setErrors((prev) => ({ ...prev, message: undefined }));
                          }
                        }}
                        placeholder={t.contact.messagePlaceholder}
                        aria-invalid={Boolean(errors.message)}
                        className="w-full px-3.5 py-2.5 rounded-lg border border-[#1F3A2B]/20 bg-[#FAF7F0]/55 text-sm text-[#2C2C2C] placeholder:text-[#2C2C2C]/45 focus:outline-none focus:ring-2 focus:ring-[#D99B26] focus:border-[#D99B26]"
                      />
                      {errors.message && (
                        <p className="text-xs text-red-700 mt-1" role="alert">
                          {errors.message}
                        </p>
                      )}
                    </div>

                    {limitError && (
                      <p className="text-xs text-red-700 font-medium" role="alert">
                        {limitError}
                      </p>
                    )}

                    <button
                      type="submit"
                      disabled={remainingToday === 0}
                      className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#D99B26] hover:bg-[#B87E14] disabled:opacity-50 disabled:cursor-not-allowed text-[#162B1F] text-sm font-semibold transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F3A2B]"
                    >
                      <Send className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>{t.contact.submitButton}</span>
                    </button>
                  </form>
                )}
              </div>
            </div>
          </RevealSection>
        </div>
      </section>

      {/* Quiet Footer */}
      <footer className="bg-[#162B1F] text-[#FAF7F0]/80 border-t border-[#FAF7F0]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm">
          <div className="flex items-center gap-2.5 text-[#FAF7F0]">
            <HexBeeMark className="w-5 h-5 text-[#D99B26] shrink-0" />
            <span className="font-serif font-semibold">{t.brandName}</span>
          </div>

          <p className="text-center text-[#FAF7F0]/75">{t.footer.rights}</p>

          <div className="flex flex-wrap items-center justify-center gap-5">
            <a href="#our-honey" className="hover:text-[#D99B26] transition-colors">
              {t.nav.ourHoney}
            </a>
            <a href="#our-farm" className="hover:text-[#D99B26] transition-colors">
              {t.nav.ourFarm}
            </a>
            <a href="#contact" className="hover:text-[#D99B26] transition-colors">
              {t.nav.contact}
            </a>
            {onOpenOwnerAdmin && (
              <button
                type="button"
                onClick={onOpenOwnerAdmin}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md border border-[#D99B26]/35 text-[#FAF7F0]/85 hover:text-[#D99B26] hover:border-[#D99B26] transition-colors"
              >
                <Lock className="w-3.5 h-3.5 text-[#D99B26]" aria-hidden="true" />
                <span>{at.footerOwnerLink}</span>
              </button>
            )}
          </div>
        </div>
      </footer>
    </>
  );
};
