import { Link } from 'react-router-dom';
import { ShieldCheck, FileText, MapPin, Clock, Phone, ArrowRight } from 'lucide-react';
import { BUSINESS_INFO, HSN_RECORDS } from '../data/businessData';
import { MEDIA_ASSETS } from '../data/mediaAssets';
import { useLanguage } from '../context/LanguageContext';

export function AboutPage() {
  const { lang } = useLanguage();

  return (
    <div className="bg-canvas pb-16">
      <section className="bg-surface border-b border-line-subtle py-10 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-brand-red">
              <ShieldCheck className="w-4 h-4" aria-hidden="true" />
              <span>
                {lang === 'hi'
                  ? 'प्रोप्राइटर आशीर्वाद पाठक • GST पंजीकृत 2021'
                  : 'Proprietor Ashirwad Pathak • GST Registered 2021'}
              </span>
            </div>

            <h1 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-ink leading-tight">
              {lang === 'hi'
                ? 'वंश पाठक बिल्डिंग मटेरियल — विश्वास, गुणवत्ता और पारदर्शिता'
                : 'Built on Personal Accountability, Genuine Brands & Regional Trust'}
            </h1>

            <p className="text-base sm:text-lg text-ink-secondary leading-relaxed">
              {lang === 'hi'
                ? `प्रोप्राइटर ${BUSINESS_INFO.proprietorHi} के प्रत्यक्ष मार्गदर्शन में सहसवान (देहगवां, पड़रिया, अंतर — बदायूँ) से संचालित प्रतिष्ठान: अधिकृत वंडर व अल्ट्राटेक सीमेंट डीलरशिप, 9-श्रेणी निर्माण सामग्री, ट्रांसपोर्ट सेवाएँ और अनाज ट्रेडिंग एजेंसी।`
                : `Led directly by Proprietor ${BUSINESS_INFO.proprietor}, ${BUSINESS_INFO.name} serves home builders, contractors, and farmers from Dehgawan, Sahaswan — uniting authorized Wonder & UltraTech Cement dealership, 9 building material categories, transport services, and a regional grains trading agency.`}
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl overflow-hidden border border-line-subtle aspect-[4/3] bg-muted shadow-card">
              <img
                src={MEDIA_ASSETS.heroHome}
                alt="Completed modern Indian family residence"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-6 ui-card p-6 sm:p-8 space-y-5">
            <div className="flex items-center gap-2.5">
              <FileText className="w-5 h-5 text-brand-red" aria-hidden="true" />
              <h2 className="font-display font-bold text-xl sm:text-2xl text-ink">
                {lang === 'hi' ? 'सत्यापित फर्म विवरण' : 'Verified Statutory Profile'}
              </h2>
            </div>

            <dl className="divide-y divide-line-subtle text-sm">
              <div className="py-3 flex justify-between gap-4">
                <dt className="text-ink-secondary">Firm Name</dt>
                <dd className="font-semibold text-ink text-right">{BUSINESS_INFO.name}</dd>
              </div>
              <div className="py-3 flex justify-between gap-4">
                <dt className="text-ink-secondary">Proprietor</dt>
                <dd className="font-semibold text-ink text-right">{BUSINESS_INFO.proprietor}</dd>
              </div>
              <div className="py-3 flex justify-between gap-4">
                <dt className="text-ink-secondary">Nature of Business</dt>
                <dd className="font-semibold text-ink text-right">
                  {BUSINESS_INFO.natureOfBusiness}
                </dd>
              </div>
              <div className="py-3 flex justify-between gap-4">
                <dt className="text-ink-secondary">Legal Status</dt>
                <dd className="font-semibold text-ink text-right">{BUSINESS_INFO.legalStatus}</dd>
              </div>
              <div className="py-3 flex justify-between gap-4">
                <dt className="text-ink-secondary">GSTIN</dt>
                <dd className="font-mono font-semibold text-brand-red text-right tabular-nums">
                  {BUSINESS_INFO.gstin}
                </dd>
              </div>
              <div className="py-3 flex justify-between gap-4">
                <dt className="text-ink-secondary">GST Registration Year</dt>
                <dd className="font-mono font-semibold text-ink text-right tabular-nums">
                  {BUSINESS_INFO.gstRegistrationYear} ({BUSINESS_INFO.yearsExperience})
                </dd>
              </div>
              <div className="py-3 flex justify-between gap-4">
                <dt className="text-ink-secondary">Authorized Dealerships</dt>
                <dd className="font-semibold text-ink text-right">
                  Wonder Cement & UltraTech Cement
                </dd>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-6 ui-card p-6 sm:p-8 space-y-5">
            <div className="space-y-1">
              <span className="text-xs font-semibold uppercase tracking-wider text-brand-red">
                {lang === 'hi' ? 'पंजीकृत कमोडिटी स्कोप' : 'Registered Commodity Scope'}
              </span>
              <h2 className="font-display font-bold text-xl sm:text-2xl text-ink">
                {lang === 'hi' ? 'आधिकारिक HSN तालिका' : 'Verified HSN Directory'}
              </h2>
            </div>

            <div className="divide-y divide-line-subtle">
              {HSN_RECORDS.map((row) => (
                <div key={row.code} className="py-3.5 flex items-start gap-4">
                  <span className="px-2.5 py-1 rounded-md bg-muted font-mono font-semibold text-xs text-ink shrink-0 tabular-nums">
                    {row.code}
                  </span>
                  <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed">
                    {row.verbatimDescription}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="ui-card p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2">
            <h2 className="font-display font-bold text-xl sm:text-2xl text-ink">
              {lang === 'hi' ? 'स्टोर एवं यार्ड का पता' : 'Visit Our Store & Yard'}
            </h2>
            <p className="text-sm text-ink-secondary flex items-center gap-2">
              <MapPin className="w-4 h-4 text-brand-red shrink-0" aria-hidden="true" />
              <span>
                {BUSINESS_INFO.addressFull} ({BUSINESS_INFO.addressRegion})
              </span>
            </p>
            <p className="text-sm text-ink-secondary flex items-center gap-2">
              <Clock className="w-4 h-4 text-brand-red shrink-0" aria-hidden="true" />
              <span>{lang === 'hi' ? BUSINESS_INFO.hoursHi : BUSINESS_INFO.hoursEn}</span>
            </p>
          </div>

          <div className="flex flex-wrap gap-3 shrink-0">
            <a
              href={`tel:+91${BUSINESS_INFO.phoneRaw}`}
              className="h-11 px-5 rounded-xl bg-brand-red hover:bg-brand-redHover text-white font-semibold text-sm inline-flex items-center gap-2 transition-colors"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              <span className="font-mono tabular-nums">{BUSINESS_INFO.phoneDisplay}</span>
            </a>
            <Link
              to="/materials"
              className="h-11 px-5 rounded-xl border border-line-strong hover:bg-muted text-ink font-semibold text-sm inline-flex items-center gap-2 transition-colors"
            >
              <span>{lang === 'hi' ? 'उत्पाद देखें' : 'Browse Products'}</span>
              <ArrowRight className="w-4 h-4 text-brand-red" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
