import { useState } from 'react';
import { Truck, MapPin, Clock, Phone, MessageSquare, CheckCircle2 } from 'lucide-react';
import { BUSINESS_INFO, buildWhatsAppUrl } from '../data/businessData';
import { MEDIA_ASSETS } from '../data/mediaAssets';
import { useLanguage } from '../context/LanguageContext';

export function TransportPage() {
  const { lang } = useLanguage();

  const [materialDetails, setMaterialDetails] = useState('');
  const [destination, setDestination] = useState('');
  const [customerName, setCustomerName] = useState('');

  const composeTransportMessage = () => {
    const lines = [
      `Namaste ${BUSINESS_INFO.proprietor} ji (${BUSINESS_INFO.name}),`,
      `I would like to enquire about Transport Services:`,
      materialDetails.trim() ? `• Material / Load Details: ${materialDetails.trim()}` : '',
      destination.trim() ? `• Destination / Site: ${destination.trim()}` : '',
      customerName.trim() ? `• Name: ${customerName.trim()}` : '',
    ].filter(Boolean);
    return lines.join('\n');
  };

  return (
    <div className="bg-canvas pb-16">
      <section className="bg-surface border-b border-line-subtle py-10 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-brand-red">
              <Truck className="w-4 h-4" aria-hidden="true" />
              <span>{lang === 'hi' ? 'ट्रांसपोर्ट विभाग' : 'Transport Division'}</span>
            </div>

            <h1 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-ink leading-tight">
              {lang === 'hi' ? 'मटेरियल ट्रांसपोर्ट सेवाएँ' : 'Material Transport Services'}
            </h1>

            <p className="text-base sm:text-lg text-ink-secondary leading-relaxed max-w-2xl">
              {lang === 'hi'
                ? 'वंश पाठक बिल्डिंग मटेरियल निर्माण सामग्री एवं बल्क मटेरियल की ढुलाई के लिए ट्रांसपोर्ट सेवाएँ प्रदान करता है।'
                : 'Vansh Pathak Building Material provides dedicated transport services for building materials and bulk construction loads.'}
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl overflow-hidden border border-line-subtle aspect-[4/3] bg-muted shadow-card">
              <img
                src={MEDIA_ASSETS.transportLogistics}
                alt="Commercial material transport truck"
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
              {lang === 'hi' ? 'ट्रांसपोर्ट एवं वाहन सुविधा' : 'Transport & Vehicle Support'}
            </h2>

            <div className="divide-y divide-line-subtle">
              <div className="py-4 first:pt-0 flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-brand-red shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h3 className="font-display font-semibold text-base text-ink">
                    {lang === 'hi'
                      ? 'निर्माण सामग्री ट्रांसपोर्ट'
                      : 'Building Material Transport'}
                  </h3>
                  <p className="text-sm text-ink-secondary leading-relaxed mt-0.5">
                    {lang === 'hi'
                      ? 'सीमेंट, राउंड बार्स, सरिया, तार और हार्डवेयर सामग्री के लिए समन्वित रोड ट्रांसपोर्ट।'
                      : 'Coordinated road transport for cement, round bars, iron rods, wires, and hardware supplies.'}
                  </p>
                </div>
              </div>

              <div className="py-4 last:pb-0 flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-brand-red shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h3 className="font-display font-semibold text-base text-ink">
                    {lang === 'hi'
                      ? 'बल्क एग्रीगेट एवं डंपर अनलोडिंग उपलब्धता'
                      : 'Bulk Aggregate & Dumper Availability'}
                  </h3>
                  <p className="text-sm text-ink-secondary leading-relaxed mt-0.5">
                    {lang === 'hi'
                      ? 'क्रश्ड स्टोन (गिट्टी), पेबल्स और भारी सामग्री की अनलोडिंग हेतु डंपर वाहन उपलब्धता।'
                      : 'Dumper vehicle support available for moving and unloading crushed stone, pebbles, and bulk site materials.'}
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
                {lang === 'hi' ? 'सीधा संपर्क' : 'Direct Enquiry'}
              </span>
              <h2 className="font-display font-bold text-2xl text-ink">
                {lang === 'hi' ? 'ट्रांसपोर्ट पूछताछ भेजें' : 'Enquire About Transport'}
              </h2>
            </div>

            <div className="space-y-4">
              <div>
                <label
                  htmlFor="transport-load"
                  className="block text-xs font-semibold text-ink mb-1.5"
                >
                  {lang === 'hi' ? 'सामग्री का विवरण' : 'Material / Load Details'}
                </label>
                <input
                  id="transport-load"
                  type="text"
                  value={materialDetails}
                  onChange={(e) => setMaterialDetails(e.target.value)}
                  placeholder={
                    lang === 'hi'
                      ? 'आवश्यक सामग्री या लोड का विवरण लिखें'
                      : 'Describe material or transport requirement'
                  }
                  className="w-full h-11 px-3.5 rounded-xl border border-line-subtle bg-canvas text-sm text-ink"
                />
              </div>

              <div>
                <label
                  htmlFor="transport-dest"
                  className="block text-xs font-semibold text-ink mb-1.5"
                >
                  {lang === 'hi' ? 'साइट / स्थान' : 'Site / Location'}
                </label>
                <input
                  id="transport-dest"
                  type="text"
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  placeholder={lang === 'hi' ? 'साइट का स्थान लिखें' : 'Enter destination location'}
                  className="w-full h-11 px-3.5 rounded-xl border border-line-subtle bg-canvas text-sm text-ink"
                />
              </div>

              <div>
                <label
                  htmlFor="transport-name"
                  className="block text-xs font-semibold text-ink mb-1.5"
                >
                  {lang === 'hi' ? 'आपका नाम' : 'Your Name'}
                </label>
                <input
                  id="transport-name"
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder={lang === 'hi' ? 'अपना नाम लिखें' : 'Enter your name'}
                  className="w-full h-11 px-3.5 rounded-xl border border-line-subtle bg-canvas text-sm text-ink"
                />
              </div>

              <div className="space-y-2.5 pt-1">
                <a
                  href={buildWhatsAppUrl(composeTransportMessage())}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-12 w-full rounded-xl bg-brand-red hover:bg-brand-redHover text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors"
                >
                  <MessageSquare className="w-4 h-4" aria-hidden="true" />
                  <span>
                    {lang === 'hi'
                      ? 'व्हाट्सएप पर ट्रांसपोर्ट पूछताछ भेजें'
                      : 'Send Transport Enquiry on WhatsApp'}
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
