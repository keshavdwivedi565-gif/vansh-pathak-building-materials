import { useState } from 'react';
import { Phone, MapPin, Clock, Send, ExternalLink, Copy, Check } from 'lucide-react';
import { BUSINESS_INFO, buildWhatsAppUrl, getStoreOpenStatus } from '../data/businessData';
import { useLanguage } from '../context/LanguageContext';

export function ContactPage() {
  const { lang } = useLanguage();
  const [name, setName] = useState('');
  const [topic, setTopic] = useState('Building Materials / Wonder & UltraTech Cement');
  const [message, setMessage] = useState('');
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

  const composeContactWhatsApp = () => {
    const lines = [
      `Namaste ${BUSINESS_INFO.proprietor} ji (${BUSINESS_INFO.name}),`,
      `Department: ${topic}`,
      name.trim() ? `Name: ${name.trim()}` : '',
      message.trim() ? `Enquiry: ${message.trim()}` : '',
    ].filter(Boolean);
    return lines.join('\n');
  };

  return (
    <div className="bg-canvas pb-16">
      <section className="bg-surface border-b border-line-subtle py-10 sm:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-2.5">
          <div className="inline-flex items-center gap-2 text-xs font-medium text-ink-secondary">
            <span
              className={`w-2 h-2 rounded-full ${
                openStatus.isOpen ? 'bg-emerald-500' : 'bg-amber-500'
              }`}
              aria-hidden="true"
            />
            <span>{lang === 'hi' ? openStatus.labelHi : openStatus.labelEn}</span>
          </div>

          <h1 className="font-display font-bold text-3xl sm:text-4xl text-ink">
            {lang === 'hi' ? 'संपर्क एवं लोकेशन' : 'Contact & Store Location'}
          </h1>

          <p className="text-sm sm:text-base text-ink-secondary max-w-2xl">
            {lang === 'hi'
              ? `प्रोप्राइटर ${BUSINESS_INFO.proprietorHi} से सीमेंट, निर्माण सामग्री, ट्रांसपोर्ट सेवाओं या अनाज व्यापार के लिए सीधे जुड़ें।`
              : `Connect directly with Proprietor ${BUSINESS_INFO.proprietor} for Wonder & UltraTech Cement, building materials, transport services, or grain trading enquiries.`}
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 space-y-4">
            <div className="ui-card p-6 space-y-3">
              <div className="flex items-center gap-2 font-display font-semibold text-base text-ink">
                <Phone className="w-4 h-4 text-brand-red" aria-hidden="true" />
                <span>{lang === 'hi' ? 'फोन एवं व्हाट्सएप' : 'Direct Phone & WhatsApp'}</span>
              </div>
              <p className="font-mono font-bold text-2xl text-ink tabular-nums">
                {BUSINESS_INFO.phoneDisplay}
              </p>
              <div className="grid grid-cols-2 gap-2.5 pt-1">
                <a
                  href={`tel:+91${BUSINESS_INFO.phoneRaw}`}
                  className="h-10 rounded-lg bg-brand-red hover:bg-brand-redHover text-white font-semibold text-xs sm:text-sm inline-flex items-center justify-center gap-1.5 transition-colors"
                >
                  <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{lang === 'hi' ? 'कॉल करें' : 'Call Now'}</span>
                </a>
                <a
                  href={buildWhatsAppUrl(`Namaste ${BUSINESS_INFO.proprietor} ji`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-10 rounded-lg border border-line-strong hover:bg-muted bg-surface text-ink font-semibold text-xs sm:text-sm inline-flex items-center justify-center gap-1.5 transition-colors"
                >
                  <Send className="w-3.5 h-3.5 text-brand-red" aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>

            <div className="ui-card p-6 space-y-3">
              <div className="flex items-center gap-2 font-display font-semibold text-base text-ink">
                <MapPin className="w-4 h-4 text-brand-red" aria-hidden="true" />
                <span>{lang === 'hi' ? 'पता' : 'Verified Address'}</span>
              </div>
              <p className="text-sm font-medium text-ink leading-relaxed">
                {BUSINESS_INFO.addressFull}
              </p>
              <p className="text-xs text-ink-secondary">{BUSINESS_INFO.addressRegion}</p>
              <div className="flex flex-wrap gap-2 pt-1">
                <a
                  href={BUSINESS_INFO.googleMapsPlaceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-9 px-3.5 rounded-lg bg-brand-red hover:bg-brand-redHover text-white font-semibold text-xs inline-flex items-center gap-1.5 transition-colors"
                >
                  <span>{lang === 'hi' ? 'गूगल मैप्स खोलें' : 'Open Google Maps'}</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={handleCopyAddress}
                  className="h-9 px-3.5 rounded-lg border border-line-subtle hover:bg-muted bg-surface text-ink font-medium text-xs inline-flex items-center gap-1.5 cursor-pointer transition-colors"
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

            <div className="ui-card p-6 space-y-1.5">
              <div className="flex items-center gap-2 font-display font-semibold text-base text-ink">
                <Clock className="w-4 h-4 text-brand-red" aria-hidden="true" />
                <span>{lang === 'hi' ? 'खुलने का समय' : 'Operating Hours'}</span>
              </div>
              <p className="text-sm font-semibold text-ink">
                {lang === 'hi' ? BUSINESS_INFO.hoursHi : BUSINESS_INFO.hoursEn}
              </p>
              <p className="text-xs text-ink-tertiary font-mono tabular-nums">
                GSTIN: {BUSINESS_INFO.gstin}
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 ui-card p-6 sm:p-8 space-y-5">
            <div className="space-y-1">
              <span className="text-xs font-semibold uppercase tracking-wider text-brand-red">
                {lang === 'hi' ? 'सीधा संदेश' : 'Quick Enquiry'}
              </span>
              <h2 className="font-display font-bold text-2xl text-ink">
                {lang === 'hi' ? 'व्हाट्सएप संदेश भेजें' : 'Send a Direct Message'}
              </h2>
            </div>

            <div className="space-y-4">
              <div>
                <label
                  htmlFor="contact-topic"
                  className="block text-xs font-semibold text-ink mb-1.5"
                >
                  {lang === 'hi' ? 'विभाग चुनें' : 'Department'}
                </label>
                <select
                  id="contact-topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full h-11 px-3.5 rounded-xl border border-line-subtle bg-canvas text-sm font-medium text-ink"
                >
                  <option value="Building Materials / Wonder & UltraTech Cement">
                    Building Materials / Wonder & UltraTech Cement
                  </option>
                  <option value="Steel Bars, Wires, Aggregates & Fasteners">
                    Steel Bars, Wires, Aggregates & Fasteners
                  </option>
                  <option value="Material Transport Services">Material Transport Services</option>
                  <option value="Grains Trading Agency">Grains Trading Agency</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-xs font-semibold text-ink mb-1.5"
                >
                  {lang === 'hi' ? 'आपका नाम' : 'Your Name'}
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={lang === 'hi' ? 'अपना नाम लिखें' : 'Enter your name'}
                  className="w-full h-11 px-3.5 rounded-xl border border-line-subtle bg-canvas text-sm text-ink"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-msg"
                  className="block text-xs font-semibold text-ink mb-1.5"
                >
                  {lang === 'hi' ? 'आपकी आवश्यकता / संदेश' : 'Your Requirement'}
                </label>
                <textarea
                  id="contact-msg"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={
                    lang === 'hi'
                      ? 'आवश्यक सामग्री, मात्रा या साइट का स्थान लिखें...'
                      : 'Mention material items, approximate quantities, or site location...'
                  }
                  className="w-full p-3.5 rounded-xl border border-line-subtle bg-canvas text-sm text-ink"
                />
              </div>

              <a
                href={buildWhatsAppUrl(composeContactWhatsApp())}
                target="_blank"
                rel="noopener noreferrer"
                className="h-12 w-full rounded-xl bg-brand-red hover:bg-brand-redHover text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors"
              >
                <Send className="w-4 h-4" aria-hidden="true" />
                <span>
                  {lang === 'hi'
                    ? `व्हाट्सएप पर भेजें (${BUSINESS_INFO.phoneRaw})`
                    : `Send via WhatsApp (${BUSINESS_INFO.phoneRaw})`}
                </span>
              </a>
            </div>
          </div>
        </div>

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
            title="Google Map — 3JVG+4QP देहगवां, Padariya, Antar, Uttar Pradesh 243638"
            src={BUSINESS_INFO.googleMapsEmbedUrl}
            className="w-full h-[360px] border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>
    </div>
  );
}
