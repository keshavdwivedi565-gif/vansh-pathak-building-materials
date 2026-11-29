import { useState } from 'react';
import { Phone, Send, ExternalLink, Copy, Check } from 'lucide-react';
import { BUSINESS_INFO, buildWhatsAppUrl, getStoreOpenStatus } from '../data/businessData';
import { MEDIA_ASSETS } from '../data/mediaAssets';
import { useLanguage } from '../context/LanguageContext';

export function ContactPage() {
  const { lang } = useLanguage();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [topic, setTopic] = useState('Building Materials / Wonder & UltraTech Cement');
  const [message, setMessage] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copiedAddress, setCopiedAddress] = useState(false);

  const openStatus = getStoreOpenStatus();

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(BUSINESS_INFO.addressFull);
      setCopiedAddress(true);
      window.setTimeout(() => setCopiedAddress(false), 1800);
    } catch {
      // Ignore clipboard failures
    }
  };

  const composeContactWhatsApp = () => {
    const lines = [
      `Namaste ${BUSINESS_INFO.proprietor} ji (${BUSINESS_INFO.name}),`,
      `Department: ${topic}`,
      name.trim() ? `Name: ${name.trim()}` : '',
      phone.trim() ? `Phone: ${phone.trim()}` : '',
      message.trim() ? `Enquiry: ${message.trim()}` : '',
    ].filter(Boolean);
    return lines.join('\n');
  };

  const handleSubmitEnquiry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) {
      setErrorMsg(
        lang === 'hi'
          ? 'कृपया अपना नाम और संदेश दोनों लिखें।'
          : 'Please enter both your name and requirement details.'
      );
      return;
    }
    if (phone.trim() && !/^[0-9+\-\s]{10,15}$/.test(phone.trim())) {
      setErrorMsg(
        lang === 'hi'
          ? 'कृपया सही 10 अंकों का मोबाइल नंबर लिखें।'
          : 'Please enter a valid 10-digit phone number.'
      );
      return;
    }
    setErrorMsg('');
    setSubmitted(true);
  };

  return (
    <div className="bg-[#f4f4f2] pb-10">
      {/* Compact Photographic Banner */}
      <section className="photo-band border-b border-zinc-800">
        <img
          src={MEDIA_ASSETS.stoneAggregates}
          alt="Vansh Pathak Building Material store and yard"
          className="photo-band-img"
        />
        <div className="photo-scrim-banner" aria-hidden="true" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-7 flex flex-col sm:flex-row sm:items-end justify-between gap-4 text-white">
          <div className="space-y-1 max-w-2xl">
            <p className="text-xs font-semibold text-brand-yellow">
              {lang === 'hi' ? openStatus.labelHi : openStatus.labelEn}
            </p>
            <h1 className="font-display font-bold text-2xl sm:text-3xl">
              {lang === 'hi' ? 'संपर्क, पता एवं गूगल मैप' : 'Contact & Store Yard Location'}
            </h1>
          </div>

          <a
            href={`tel:+91${BUSINESS_INFO.phoneRaw}`}
            className="h-10 px-4 rounded-lg bg-brand-red hover:bg-brand-redHover text-white font-mono font-semibold text-xs sm:text-sm inline-flex items-center gap-1.5 self-start sm:self-auto whitespace-nowrap tabular-nums"
          >
            <Phone className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{BUSINESS_INFO.phoneDisplay}</span>
          </a>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 space-y-5">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* Left Verified Info Card */}
          <div className="lg:col-span-5 space-y-4">
            <div className="ui-card p-5 space-y-4">
              <div>
                <span className="text-xs font-semibold text-brand-red">
                  {lang === 'hi' ? 'प्रत्यक्ष फोन व व्हाट्सएप' : 'Direct Phone & WhatsApp'}
                </span>
                <p className="font-mono font-bold text-2xl text-ink tabular-nums mt-0.5">
                  {BUSINESS_INFO.phoneDisplay}
                </p>
                <p className="text-xs text-zinc-500 mt-0.5">
                  {lang === 'hi'
                    ? `प्रोप्राइटर: ${BUSINESS_INFO.proprietorHi}`
                    : `Proprietor: ${BUSINESS_INFO.proprietor}`}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <a
                  href={`tel:+91${BUSINESS_INFO.phoneRaw}`}
                  className="h-10 rounded-lg bg-brand-red hover:bg-brand-redHover text-white font-semibold text-xs inline-flex items-center justify-center gap-1.5"
                >
                  <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{lang === 'hi' ? 'कॉल करें' : 'Call Now'}</span>
                </a>
                <a
                  href={buildWhatsAppUrl(`Namaste ${BUSINESS_INFO.proprietor} ji`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-10 rounded-lg bg-brand-yellow hover:bg-brand-yellowDeep text-ink font-semibold text-xs inline-flex items-center justify-center gap-1.5"
                >
                  <Send className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>
              </div>

              <div className="pt-3 border-t border-zinc-200 space-y-2">
                <div className="text-xs font-semibold text-zinc-500">
                  {lang === 'hi' ? 'सत्यापित पता एवं समय' : 'Verified Address & Hours'}
                </div>
                <p className="text-sm font-semibold text-ink leading-snug">
                  {BUSINESS_INFO.addressFull}
                </p>
                <p className="text-xs text-zinc-600">
                  {BUSINESS_INFO.addressRegion} ·{' '}
                  {lang === 'hi' ? BUSINESS_INFO.hoursHi : BUSINESS_INFO.hoursEn}
                </p>
                <p className="font-mono text-xs text-zinc-500 tabular-nums">
                  GSTIN: {BUSINESS_INFO.gstin}
                </p>

                <div className="flex flex-wrap gap-2 pt-1">
                  <a
                    href={BUSINESS_INFO.googleMapsPlaceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="h-9 px-3 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-white font-semibold text-xs inline-flex items-center gap-1.5"
                  >
                    <span>{lang === 'hi' ? 'गूगल मैप्स' : 'Open Maps'}</span>
                    <ExternalLink className="w-3.5 h-3.5 text-brand-yellow" aria-hidden="true" />
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyAddress}
                    className="h-9 px-3 rounded-lg border border-zinc-300 hover:bg-zinc-100 text-ink font-semibold text-xs inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    {copiedAddress ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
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
            </div>
          </div>

          {/* Right Validated Direct Message Form */}
          <div className="lg:col-span-7 ui-card p-5 sm:p-6 space-y-4">
            <div>
              <span className="text-xs font-semibold text-brand-red">
                {lang === 'hi' ? 'सीधा संदेश फॉर्म' : 'Validated Enquiry Desk'}
              </span>
              <h2 className="font-display font-bold text-lg text-ink mt-0.5">
                {lang === 'hi' ? 'व्हाट्सएप पूछताछ तैयार करें' : 'Prepare & Send Direct Enquiry'}
              </h2>
            </div>

            <form onSubmit={handleSubmitEnquiry} className="space-y-3.5">
              <div>
                <label htmlFor="contact-topic" className="block text-xs font-semibold text-ink mb-1">
                  {lang === 'hi' ? 'विभाग चुनें' : 'Department'}
                </label>
                <select
                  id="contact-topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full h-10 px-3 rounded-lg border border-zinc-300 bg-zinc-50 text-sm font-medium text-ink"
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

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-semibold text-ink mb-1">
                    {lang === 'hi' ? 'आपका नाम *' : 'Your Name *'}
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errorMsg) setErrorMsg('');
                    }}
                    placeholder={lang === 'hi' ? 'अपना नाम लिखें' : 'Enter your name'}
                    className="w-full h-10 px-3 rounded-lg border border-zinc-300 bg-zinc-50 text-sm text-ink"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-phone"
                    className="block text-xs font-semibold text-ink mb-1"
                  >
                    {lang === 'hi' ? 'मोबाइल नंबर (वैकल्पिक)' : 'Phone Number (optional)'}
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      if (errorMsg) setErrorMsg('');
                    }}
                    placeholder="10-digit mobile number"
                    className="w-full h-10 px-3 rounded-lg border border-zinc-300 bg-zinc-50 text-sm text-ink font-mono tabular-nums"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-msg" className="block text-xs font-semibold text-ink mb-1">
                  {lang === 'hi' ? 'आपकी आवश्यकता / संदेश *' : 'Your Requirement *'}
                </label>
                <textarea
                  id="contact-msg"
                  rows={3}
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (errorMsg) setErrorMsg('');
                  }}
                  placeholder={
                    lang === 'hi'
                      ? 'आवश्यक सामग्री, मात्रा या साइट का स्थान लिखें...'
                      : 'Mention material items, quantities, or site location...'
                  }
                  className="w-full p-3 rounded-lg border border-zinc-300 bg-zinc-50 text-sm text-ink"
                />
              </div>

              {errorMsg && <p className="text-xs font-semibold text-brand-red">{errorMsg}</p>}

              {submitted && (
                <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-200 flex flex-wrap items-center justify-between gap-2 text-xs text-emerald-900">
                  <span className="font-semibold inline-flex items-center gap-1.5">
                    <Check className="w-4 h-4 text-emerald-700" aria-hidden="true" />
                    <span>
                      {lang === 'hi'
                        ? 'संदेश तैयार है — नीचे बटन से व्हाट्सएप खोलें।'
                        : 'Enquiry validated and ready — send directly on WhatsApp.'}
                    </span>
                  </span>
                  <a
                    href={buildWhatsAppUrl(composeContactWhatsApp())}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1.5 rounded bg-emerald-700 text-white font-semibold"
                  >
                    {lang === 'hi' ? 'व्हाट्सएप खोलें' : 'Launch WhatsApp'}
                  </a>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <button
                  type="submit"
                  className="h-11 px-4 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-white font-semibold text-xs sm:text-sm cursor-pointer transition-colors"
                >
                  {lang === 'hi' ? 'विवरण सत्यापित करें' : 'Prepare Enquiry'}
                </button>
                <a
                  href={buildWhatsAppUrl(composeContactWhatsApp())}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-11 px-4 rounded-lg bg-brand-red hover:bg-brand-redHover text-white font-semibold text-xs sm:text-sm inline-flex items-center justify-center gap-1.5 transition-colors"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                  <span>
                    {lang === 'hi'
                      ? `व्हाट्सएप (${BUSINESS_INFO.phoneRaw})`
                      : `WhatsApp (${BUSINESS_INFO.phoneRaw})`}
                  </span>
                </a>
              </div>
            </form>
          </div>
        </div>

        {/* Embedded Google Map */}
        <div className="ui-card overflow-hidden">
          <iframe
            title="Google Map — 3JVG+4QP देहगवां, Padariya, Antar, Uttar Pradesh 243638"
            src={BUSINESS_INFO.googleMapsEmbedUrl}
            className="w-full h-[300px] border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>
    </div>
  );
}
