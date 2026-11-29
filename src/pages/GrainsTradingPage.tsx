import { useState } from 'react';
import { Wheat, MapPin, Clock, Phone, MessageSquare, CheckCircle2 } from 'lucide-react';
import { BUSINESS_INFO, buildWhatsAppUrl } from '../data/businessData';
import { MEDIA_ASSETS } from '../data/mediaAssets';
import { useLanguage } from '../context/LanguageContext';

export function GrainsTradingPage() {
  const { lang } = useLanguage();
  const [enquiryDetails, setEnquiryDetails] = useState('');
  const [locationName, setLocationName] = useState('');
  const [partyName, setPartyName] = useState('');

  const composeGrainEnquiry = () => {
    const lines = [
      `Namaste ${BUSINESS_INFO.proprietor} ji (${BUSINESS_INFO.name} — Grains Trading Agency),`,
      enquiryDetails.trim() ? `• Grain Enquiry: ${enquiryDetails.trim()}` : '',
      locationName.trim() ? `• Location: ${locationName.trim()}` : '',
      partyName.trim() ? `• Name: ${partyName.trim()}` : '',
    ].filter(Boolean);
    return lines.join('\n');
  };

  return (
    <div className="bg-canvas pb-16">
      <section className="bg-surface border-b border-line-subtle py-10 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-brand-red">
              <Wheat className="w-4 h-4" aria-hidden="true" />
              <span>{lang === 'hi' ? 'अनाज व्यापार विभाग' : 'Grains Division'}</span>
            </div>

            <h1 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-ink leading-tight">
              {lang === 'hi' ? 'अनाज ट्रेडिंग एजेंसी' : 'Grains Trading Agency'}
            </h1>

            <p className="text-base sm:text-lg text-ink-secondary leading-relaxed max-w-2xl">
              {lang === 'hi'
                ? `प्रोप्राइटर ${BUSINESS_INFO.proprietorHi} के संचालन में वंश पाठक बिल्डिंग मटेरियल के साथ संचालित कृषि अनाज व्यापार एवं खरीद-बिक्री एजेंसी।`
                : `Operated alongside Vansh Pathak Building Material under Proprietor ${BUSINESS_INFO.proprietor}, dealing and trading in agricultural grains.`}
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl overflow-hidden border border-line-subtle aspect-[4/3] bg-muted shadow-card">
              <img
                src={MEDIA_ASSETS.grainsTrading}
                alt="Agricultural grains trading agency"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-6 space-y-6">
          <div className="ui-card p-6 sm:p-8 space-y-5">
            <h2 className="font-display font-bold text-2xl text-ink">
              {lang === 'hi' ? 'कृषि अनाज व्यापार' : 'Agricultural Grain Trading'}
            </h2>

            <div className="divide-y divide-line-subtle">
              <div className="py-4 first:pt-0 flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h3 className="font-display font-semibold text-base text-ink">
                    {lang === 'hi' ? 'अनाज खरीद एवं बिक्री' : 'Grain Procurement & Trade'}
                  </h3>
                  <p className="text-sm text-ink-secondary leading-relaxed mt-0.5">
                    {lang === 'hi'
                      ? 'कृषि अनाज व्यापार से संबंधित जानकारी एवं पूछताछ के लिए सीधे संपर्क करें।'
                      : 'Connect directly with the agency for agricultural grain buying, selling, and trade enquiries.'}
                  </p>
                </div>
              </div>

              <div className="py-4 last:pb-0 flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-brand-red shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h3 className="font-display font-semibold text-base text-ink">
                    {lang === 'hi' ? 'प्रत्यक्ष संपर्क' : 'Direct Proprietor Coordination'}
                  </h3>
                  <p className="text-sm text-ink-secondary leading-relaxed mt-0.5">
                    {lang === 'hi'
                      ? `सप्ताह के सातों दिन सुबह 8:00 बजे से रात 8:00 बजे तक उपलब्ध (${BUSINESS_INFO.phoneDisplay})।`
                      : `Available all 7 days from 8:00 AM to 8:00 PM (${BUSINESS_INFO.phoneDisplay}).`}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="ui-card p-6 space-y-2.5 text-sm text-ink-secondary">
            <div className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-brand-red shrink-0 mt-1" aria-hidden="true" />
              <span>
                <strong className="text-ink block">{BUSINESS_INFO.addressFull}</strong>
                <span>{BUSINESS_INFO.addressRegion}</span>
              </span>
            </div>
            <div className="flex items-center gap-2.5">
              <Clock className="w-4 h-4 text-brand-red shrink-0" aria-hidden="true" />
              <span>{lang === 'hi' ? BUSINESS_INFO.hoursHi : BUSINESS_INFO.hoursEn}</span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="ui-card p-6 sm:p-8 space-y-5">
            <div className="space-y-1">
              <span className="text-xs font-semibold uppercase tracking-wider text-brand-red">
                {lang === 'hi' ? 'संपर्क डेस्क' : 'Enquiry Desk'}
              </span>
              <h2 className="font-display font-bold text-2xl text-ink">
                {lang === 'hi' ? 'अनाज एजेंसी से जुड़ें' : 'Contact Grains Agency'}
              </h2>
            </div>

            <div className="space-y-4">
              <div>
                <label
                  htmlFor="grain-details"
                  className="block text-xs font-semibold text-ink mb-1.5"
                >
                  {lang === 'hi' ? 'पूछताछ का विवरण' : 'Enquiry Details'}
                </label>
                <input
                  id="grain-details"
                  type="text"
                  value={enquiryDetails}
                  onChange={(e) => setEnquiryDetails(e.target.value)}
                  placeholder={
                    lang === 'hi'
                      ? 'अनाज खरीद / बिक्री से संबंधित विवरण लिखें'
                      : 'Enter grain trading enquiry details'
                  }
                  className="w-full h-11 px-3.5 rounded-xl border border-line-subtle bg-canvas text-sm text-ink"
                />
              </div>

              <div>
                <label
                  htmlFor="grain-loc"
                  className="block text-xs font-semibold text-ink mb-1.5"
                >
                  {lang === 'hi' ? 'गाँव / शहर' : 'Location'}
                </label>
                <input
                  id="grain-loc"
                  type="text"
                  value={locationName}
                  onChange={(e) => setLocationName(e.target.value)}
                  placeholder={lang === 'hi' ? 'स्थान लिखें' : 'Enter village or town'}
                  className="w-full h-11 px-3.5 rounded-xl border border-line-subtle bg-canvas text-sm text-ink"
                />
              </div>

              <div>
                <label
                  htmlFor="grain-name"
                  className="block text-xs font-semibold text-ink mb-1.5"
                >
                  {lang === 'hi' ? 'आपका नाम' : 'Your Name'}
                </label>
                <input
                  id="grain-name"
                  type="text"
                  value={partyName}
                  onChange={(e) => setPartyName(e.target.value)}
                  placeholder={lang === 'hi' ? 'अपना नाम लिखें' : 'Enter your name'}
                  className="w-full h-11 px-3.5 rounded-xl border border-line-subtle bg-canvas text-sm text-ink"
                />
              </div>

              <div className="space-y-2.5 pt-1">
                <a
                  href={buildWhatsAppUrl(composeGrainEnquiry())}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-12 w-full rounded-xl bg-brand-red hover:bg-brand-redHover text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors"
                >
                  <MessageSquare className="w-4 h-4" aria-hidden="true" />
                  <span>
                    {lang === 'hi' ? 'व्हाट्सएप पर भेजें' : 'Send Enquiry on WhatsApp'}
                  </span>
                </a>

                <a
                  href={`tel:+91${BUSINESS_INFO.phoneRaw}`}
                  className="h-11 w-full rounded-xl border border-line-strong hover:bg-muted bg-surface text-ink font-semibold text-sm flex items-center justify-center gap-2 transition-colors"
                >
                  <Phone className="w-4 h-4 text-brand-red" aria-hidden="true" />
                  <span className="font-mono tabular-nums">{BUSINESS_INFO.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
