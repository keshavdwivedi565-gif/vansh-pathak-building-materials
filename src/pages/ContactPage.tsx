import { useState } from 'react';
import { Phone, MapPin, Clock, Send, ExternalLink, Copy, Check } from 'lucide-react';
import { BUSINESS_INFO, buildWhatsAppUrl, getStoreOpenStatus } from '../data/businessData';
import { MEDIA_ASSETS } from '../data/mediaAssets';
import { useLanguage } from '../context/LanguageContext';
import { Reveal } from '../components/Reveal';
import { StructuredEnquiryForm } from '../components/StructuredEnquiryForm';

export function ContactPage() {
  const { lang } = useLanguage();
  const [copiedAddress, setCopiedAddress] = useState(false);
  const openStatus = getStoreOpenStatus();

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(BUSINESS_INFO.addressFull);
      setCopiedAddress(true);
      window.setTimeout(() => setCopiedAddress(false), 2000);
    } catch {
      // Ignore clipboard failures
    }
  };

  return (
    <div className="bg-canvas pb-16">
      <section className="bg-surface border-b border-line-subtle py-10 sm:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-2.5">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-ink-secondary">
              <span
                className={`w-2 h-2 rounded-sm ${
                  openStatus.isOpen ? 'bg-emerald-600' : 'bg-amber-600'
                }`}
                aria-hidden="true"
              />
              <span>{lang === 'hi' ? openStatus.labelHi : openStatus.labelEn}</span>
            </div>

            <h1 className="font-display font-bold text-3xl sm:text-4xl text-ink">
              {lang === 'hi' ? 'संपर्क एवं लोकेशन डेस्क' : 'Contact & Store Location Desk'}
            </h1>

            <p className="text-sm sm:text-base text-ink-secondary max-w-2xl">
              {lang === 'hi'
                ? `प्रोप्राइटर ${BUSINESS_INFO.proprietorHi} से वंडर व अल्ट्राटेक सीमेंट, निर्माण सामग्री, ट्रांसपोर्ट सेवाओं या अनाज व्यापार के लिए सीधे जुड़ें।`
                : `Connect directly with Proprietor ${BUSINESS_INFO.proprietor} for Wonder & UltraTech Cement, building materials, transport services, or grain trading enquiries.`}
            </p>
          </div>

          <div className="lg:col-span-4">
            <div className="rounded-lg overflow-hidden border border-line-strong aspect-[16/10] bg-muted shadow-card">
              <img
                src={MEDIA_ASSETS.firmYardOverview}
                alt="Building material warehouse and supply desk"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Direct Trust & Contact Cards */}
          <div className="lg:col-span-5 space-y-4">
            <Reveal>
              <div className="ui-card p-6 space-y-3">
                <div className="flex items-center gap-2 font-display font-bold text-base text-ink">
                  <Phone className="w-4 h-4 text-brand-red" aria-hidden="true" />
                  <span>{lang === 'hi' ? 'सीधा फोन एवं व्हाट्सएप' : 'Direct Phone & WhatsApp'}</span>
                </div>
                <p className="font-mono font-bold text-2xl text-ink tabular-nums">
                  {BUSINESS_INFO.phoneDisplay}
                </p>
                <p className="text-xs text-ink-secondary">
                  Proprietor: <strong className="text-ink">{BUSINESS_INFO.proprietor}</strong>
                </p>
                <div className="grid grid-cols-2 gap-2.5 pt-1">
                  <a
                    href={`tel:+91${BUSINESS_INFO.phoneRaw}`}
                    className="h-10 rounded-md bg-brand-red hover:bg-brand-redHover text-white font-semibold text-xs sm:text-sm inline-flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{lang === 'hi' ? 'कॉल करें' : 'Call Now'}</span>
                  </a>
                  <a
                    href={buildWhatsAppUrl(`Namaste ${BUSINESS_INFO.proprietor} ji`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="h-10 rounded-md border border-line-strong hover:bg-muted bg-surface text-ink font-semibold text-xs sm:text-sm inline-flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <Send className="w-3.5 h-3.5 text-brand-red" aria-hidden="true" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>
            </Reveal>

            <Reveal delayMs={50}>
              <div className="ui-card p-6 space-y-3">
                <div className="flex items-center gap-2 font-display font-bold text-base text-ink">
                  <MapPin className="w-4 h-4 text-brand-red" aria-hidden="true" />
                  <span>{lang === 'hi' ? 'पंजीकृत पता' : 'Registered Store Address'}</span>
                </div>
                <p className="text-sm font-semibold text-ink leading-relaxed">
                  {BUSINESS_INFO.addressFull}
                </p>
                <p className="text-xs text-ink-secondary">{BUSINESS_INFO.addressRegion}</p>
                <div className="flex flex-wrap gap-2 pt-1">
                  <a
                    href={BUSINESS_INFO.googleMapsPlaceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="h-9 px-3.5 rounded-md bg-brand-red hover:bg-brand-redHover text-white font-semibold text-xs inline-flex items-center gap-1.5 transition-colors"
                  >
                    <span>{lang === 'hi' ? 'गूगल मैप्स खोलें' : 'Open Google Maps'}</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyAddress}
                    className="h-9 px-3.5 rounded-md border border-line-subtle hover:bg-muted bg-surface text-ink font-medium text-xs inline-flex items-center gap-1.5 cursor-pointer transition-colors"
                  >
                    {copiedAddress ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
                        <span>{lang === 'hi' ? 'कॉपी हुआ' : 'Copied'}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{lang === 'hi' ? 'पता कॉपी करें' : 'Copy Address'}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </Reveal>

            <Reveal delayMs={90}>
              <div className="ui-card p-6 space-y-1.5">
                <div className="flex items-center gap-2 font-display font-bold text-base text-ink">
                  <Clock className="w-4 h-4 text-brand-red" aria-hidden="true" />
                  <span>{lang === 'hi' ? 'खुलने का समय व GST' : 'Operating Hours & GST'}</span>
                </div>
                <p className="text-sm font-semibold text-ink">
                  {lang === 'hi' ? BUSINESS_INFO.hoursHi : BUSINESS_INFO.hoursEn}
                </p>
                <p className="text-xs text-ink-secondary font-mono tabular-nums">
                  GSTIN: <strong className="text-ink">{BUSINESS_INFO.gstin}</strong> (Reg.{' '}
                  {BUSINESS_INFO.gstRegistrationYear})
                </p>
              </div>
            </Reveal>
          </div>

          {/* Right: Advanced Structured Business Enquiry Form with Dropdowns */}
          <div className="lg:col-span-7">
            <Reveal delayMs={60}>
              <div className="ui-card p-6 sm:p-8 space-y-5">
                <div className="border-b border-line-subtle pb-4 space-y-1">
                  <span className="text-xs font-bold uppercase tracking-wider text-brand-red">
                    {lang === 'hi' ? 'संरचित व्यापारिक पूछताछ' : 'Structured Business Enquiry'}
                  </span>
                  <h2 className="font-display font-bold text-2xl text-ink">
                    {lang === 'hi'
                      ? 'विभाग, ब्रांड एवं आवश्यकता चुनें'
                      : 'Send a Detailed Enquiry With Dropdown Selection'}
                  </h2>
                  <p className="text-sm text-ink-secondary">
                    {lang === 'hi'
                      ? 'सभी आवश्यक विवरण चुनकर सीधे व्हाट्सएप पर आधिकारिक पूछताछ भेजें।'
                      : 'Select division, material/brand, buyer profile, scale, and transport preference below.'}
                  </p>
                </div>

                <StructuredEnquiryForm idPrefix="contact-enq" />
              </div>
            </Reveal>
          </div>
        </div>

        <Reveal>
          <div className="ui-card overflow-hidden">
            <div className="px-6 py-3.5 border-b border-line-subtle flex flex-wrap items-center justify-between gap-2 bg-surface">
              <span className="font-display font-semibold text-sm text-ink">
                {BUSINESS_INFO.addressFull}
              </span>
              <a
                href={BUSINESS_INFO.googleMapsPlaceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-semibold text-brand-red inline-flex items-center gap-1 hover:underline"
              >
                <span>Open Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
            <iframe
              title="Vansh Pathak Building Material Map"
              src={BUSINESS_INFO.googleMapsEmbedUrl}
              className="w-full h-[360px] border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </Reveal>
      </section>
    </div>
  );
}
