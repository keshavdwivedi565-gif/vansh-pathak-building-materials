import { Truck, MapPin, Clock, CheckCircle2 } from 'lucide-react';
import { BUSINESS_INFO } from '../data/businessData';
import { MEDIA_ASSETS } from '../data/mediaAssets';
import { useLanguage } from '../context/LanguageContext';
import { Reveal } from '../components/Reveal';
import { StructuredEnquiryForm } from '../components/StructuredEnquiryForm';

export function TransportPage() {
  const { lang } = useLanguage();

  return (
    <div className="bg-canvas pb-16">
      <section className="bg-surface border-b border-line-subtle py-10 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-red">
              <Truck className="w-4 h-4" aria-hidden="true" />
              <span>{lang === 'hi' ? 'ट्रांसपोर्ट विभाग' : 'Transport Division'}</span>
            </div>

            <h1 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-ink leading-tight">
              {lang === 'hi' ? 'मटेरियल ट्रांसपोर्ट सेवाएँ' : 'Material Transport Services'}
            </h1>

            <p className="text-base sm:text-[17px] text-ink-secondary leading-relaxed max-w-2xl">
              {lang === 'hi'
                ? 'वंश पाठक बिल्डिंग मटेरियल निर्माण सामग्री एवं बल्क मटेरियल की व्यवस्थित ढुलाई और साइट अनलोडिंग के लिए समर्पित ट्रांसपोर्ट सेवाएँ प्रदान करता है।'
                : 'Vansh Pathak Building Material provides dedicated road transport services for building materials and bulk construction loads across Sahaswan and surrounding sites.'}
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-lg overflow-hidden border border-line-strong aspect-[4/3] bg-muted shadow-card">
              <img
                src={MEDIA_ASSETS.transportLogistics}
                alt="Commercial material transport truck"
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
                {lang === 'hi' ? 'ट्रांसपोर्ट एवं वाहन सहयोग' : 'Transport & Dispatch Capabilities'}
              </h2>

              <div className="divide-y divide-line-subtle">
                <div className="py-4 first:pt-0 flex items-start gap-3">
                  <CheckCircle2
                    className="w-5 h-5 text-brand-red shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="font-display font-semibold text-base text-ink">
                      {lang === 'hi'
                        ? 'निर्माण सामग्री ट्रांसपोर्ट'
                        : 'Building Material Site Dispatch'}
                    </h3>
                    <p className="text-sm text-ink-secondary leading-relaxed mt-0.5">
                      {lang === 'hi'
                        ? 'सीमेंट, राउंड बार्स, सरिया, तार और हार्डवेयर सामग्री के लिए समन्वित रोड ट्रांसपोर्ट।'
                        : 'Coordinated road transport for cement, round bars, iron rods, wires, and hardware supplies.'}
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
                        ? 'बल्क एग्रीगेट एवं डंपर उपलब्धता'
                        : 'Bulk Aggregate & Dumper Unloading'}
                    </h3>
                    <p className="text-sm text-ink-secondary leading-relaxed mt-0.5">
                      {lang === 'hi'
                        ? 'क्रश्ड स्टोन (गिट्टी), पेबल्स और भारी सामग्री की अनलोडिंग हेतु डंपर वाहन सहयोग।'
                        : 'Dumper vehicle support available for moving and unloading crushed stone, pebbles, and bulk site materials.'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delayMs={60}>
            <div className="ui-card overflow-hidden">
              <div className="aspect-[16/9] bg-muted">
                <img
                  src={MEDIA_ASSETS.stoneAggregates}
                  alt="Stone aggregates ready for site transport"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-5 space-y-2 text-sm text-ink-secondary">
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
          </Reveal>
        </div>

        <div className="lg:col-span-7">
          <Reveal delayMs={80}>
            <div className="ui-card p-6 sm:p-8 space-y-5">
              <div className="border-b border-line-subtle pb-4 space-y-1">
                <span className="text-xs font-bold uppercase tracking-wider text-brand-red">
                  {lang === 'hi' ? 'ट्रांसपोर्ट पूछताछ डेस्क' : 'Structured Transport Enquiry'}
                </span>
                <h2 className="font-display font-bold text-2xl text-ink">
                  {lang === 'hi' ? 'ट्रांसपोर्ट आवश्यकता दर्ज करें' : 'Request Material Transport'}
                </h2>
                <p className="text-sm text-ink-secondary">
                  {lang === 'hi'
                    ? 'लोड का प्रकार, अनलोडिंग माध्यम और समय-सीमा चुनकर सीधे व्हाट्सएप या फोन से जुड़ें।'
                    : 'Select transport category, fulfilment mode, and timeline from the dropdowns below.'}
                </p>
              </div>

              <StructuredEnquiryForm defaultDivision="transport" idPrefix="transport-enq" />
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
