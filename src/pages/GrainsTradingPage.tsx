import { Wheat, MapPin, Clock, CheckCircle2 } from 'lucide-react';
import { BUSINESS_INFO } from '../data/businessData';
import { MEDIA_ASSETS } from '../data/mediaAssets';
import { useLanguage } from '../context/LanguageContext';
import { Reveal } from '../components/Reveal';
import { StructuredEnquiryForm } from '../components/StructuredEnquiryForm';

export function GrainsTradingPage() {
  const { lang } = useLanguage();

  return (
    <div className="bg-canvas pb-16">
      <section className="bg-surface border-b border-line-subtle py-10 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-red">
              <Wheat className="w-4 h-4" aria-hidden="true" />
              <span>{lang === 'hi' ? 'अनाज व्यापार विभाग' : 'Grains Division'}</span>
            </div>

            <h1 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-ink leading-tight">
              {lang === 'hi' ? 'अनाज ट्रेडिंग एजेंसी' : 'Grains Trading Agency'}
            </h1>

            <p className="text-base sm:text-[17px] text-ink-secondary leading-relaxed max-w-2xl">
              {lang === 'hi'
                ? `प्रोप्राइटर ${BUSINESS_INFO.proprietorHi} के संचालन में वंश पाठक बिल्डिंग मटेरियल के साथ संचालित कृषि अनाज व्यापार एवं खरीद-बिक्री एजेंसी।`
                : `Operated alongside Vansh Pathak Building Material under Proprietor ${BUSINESS_INFO.proprietor}, dealing and trading in agricultural grains from Dehgawan, Sahaswan.`}
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-lg overflow-hidden border border-line-strong aspect-[4/3] bg-muted shadow-card">
              <img
                src={MEDIA_ASSETS.grainsTrading}
                alt="Agricultural grains trading agency"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 space-y-6">
          <Reveal>
            <div className="ui-card p-6 sm:p-7 space-y-5">
              <h2 className="font-display font-bold text-xl sm:text-2xl text-ink">
                {lang === 'hi' ? 'कृषि अनाज व्यापार' : 'Agricultural Grain Trading'}
              </h2>

              <div className="divide-y divide-line-subtle">
                <div className="py-4 first:pt-0 flex items-start gap-3">
                  <CheckCircle2
                    className="w-5 h-5 text-amber-600 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="font-display font-semibold text-base text-ink">
                      {lang === 'hi' ? 'अनाज खरीद एवं बिक्री' : 'Grain Procurement & Trade'}
                    </h3>
                    <p className="text-sm text-ink-secondary leading-relaxed mt-0.5">
                      {lang === 'hi'
                        ? 'कृषि अनाज व्यापार से संबंधित जानकारी एवं पूछताछ के लिए सीधे एजेंसी से जुड़ें।'
                        : 'Connect directly with the agency for agricultural grain buying, selling, and trade enquiries.'}
                    </p>
                  </div>
                </div>

                <div className="py-4 last:pb-0 flex items-start gap-3">
                  <CheckCircle2
                    className="w-5 h-5 text-brand-red shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="font-display font-semibold text-base text-ink">
                      {lang === 'hi'
                        ? 'प्रत्यक्ष प्रोप्राइटर समन्वय'
                        : 'Direct Proprietor Coordination'}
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
          </Reveal>

          <Reveal delayMs={60}>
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
          </Reveal>
        </div>

        <div className="lg:col-span-7">
          <Reveal delayMs={80}>
            <div className="ui-card p-6 sm:p-8 space-y-5">
              <div className="border-b border-line-subtle pb-4 space-y-1">
                <span className="text-xs font-bold uppercase tracking-wider text-brand-red">
                  {lang === 'hi' ? 'अनाज व्यापार पूछताछ डेस्क' : 'Grains Agency Enquiry Desk'}
                </span>
                <h2 className="font-display font-bold text-2xl text-ink">
                  {lang === 'hi' ? 'अनाज एजेंसी से संपर्क करें' : 'Submit Grains Trading Enquiry'}
                </h2>
                <p className="text-sm text-ink-secondary">
                  {lang === 'hi'
                    ? 'नीचे ड्रॉपडाउन से अनाज खरीद/बिक्री का विकल्प चुनकर सीधा संदेश भेजें।'
                    : 'Choose your grain trading requirement from the dropdowns below to connect directly.'}
                </p>
              </div>

              <StructuredEnquiryForm defaultDivision="grains" idPrefix="grains-enq" />
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
