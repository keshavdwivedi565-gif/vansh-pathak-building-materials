import { Link } from 'react-router-dom';
import { Phone, ArrowRight } from 'lucide-react';
import { BUSINESS_INFO, HSN_RECORDS } from '../data/businessData';
import { MEDIA_ASSETS } from '../data/mediaAssets';
import { useLanguage } from '../context/LanguageContext';

export function AboutPage() {
  const { lang } = useLanguage();

  return (
    <div className="bg-[#f4f4f2] pb-10">
      {/* Compact Photographic Banner */}
      <section className="photo-band border-b border-zinc-800">
        <img
          src={MEDIA_ASSETS.heroHome}
          alt="Modern residential construction supplied by Vansh Pathak Building Material"
          className="photo-band-img"
        />
        <div className="photo-scrim-banner" aria-hidden="true" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-7 flex flex-col sm:flex-row sm:items-end justify-between gap-4 text-white">
          <div className="space-y-1 max-w-2xl">
            <p className="text-xs font-semibold text-brand-yellow">
              {lang === 'hi'
                ? `प्रोप्राइटर ${BUSINESS_INFO.proprietorHi} · GST पंजीकृत ${BUSINESS_INFO.gstRegistrationYear}`
                : `Proprietor ${BUSINESS_INFO.proprietor} · GST Registered ${BUSINESS_INFO.gstRegistrationYear}`}
            </p>
            <h1 className="font-display font-bold text-2xl sm:text-3xl">
              {lang === 'hi'
                ? 'वंश पाठक बिल्डिंग मटेरियल — फर्म व GST विवरण'
                : 'Verified Statutory Profile & HSN Directory'}
            </h1>
          </div>

          <div className="flex flex-wrap gap-2 shrink-0">
            <a
              href={`tel:+91${BUSINESS_INFO.phoneRaw}`}
              className="h-10 px-4 rounded-lg bg-brand-red hover:bg-brand-redHover text-white font-mono font-semibold text-xs sm:text-sm inline-flex items-center gap-1.5 whitespace-nowrap tabular-nums"
            >
              <Phone className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{BUSINESS_INFO.phoneDisplay}</span>
            </a>
            <Link
              to="/materials"
              className="h-10 px-4 rounded-lg bg-white/15 hover:bg-white/25 border border-white/25 text-white font-semibold text-xs sm:text-sm inline-flex items-center gap-1.5 whitespace-nowrap"
            >
              <span>{lang === 'hi' ? 'उत्पाद देखें' : 'Browse Catalog'}</span>
              <ArrowRight className="w-3.5 h-3.5 text-brand-yellow" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Statutory Credentials Table */}
        <div className="lg:col-span-5 ui-card p-5 sm:p-6 space-y-4">
          <h2 className="font-display font-bold text-lg text-ink">
            {lang === 'hi' ? 'सत्यापित फर्म विवरण' : 'Verified Firm Details'}
          </h2>

          <dl className="divide-y divide-zinc-200 text-xs sm:text-sm">
            <div className="py-2.5 flex justify-between gap-4">
              <dt className="text-zinc-500">Firm Name</dt>
              <dd className="font-semibold text-ink text-right">{BUSINESS_INFO.name}</dd>
            </div>
            <div className="py-2.5 flex justify-between gap-4">
              <dt className="text-zinc-500">Proprietor</dt>
              <dd className="font-semibold text-ink text-right">{BUSINESS_INFO.proprietor}</dd>
            </div>
            <div className="py-2.5 flex justify-between gap-4">
              <dt className="text-zinc-500">Nature of Business</dt>
              <dd className="font-semibold text-ink text-right">{BUSINESS_INFO.natureOfBusiness}</dd>
            </div>
            <div className="py-2.5 flex justify-between gap-4">
              <dt className="text-zinc-500">Legal Status</dt>
              <dd className="font-semibold text-ink text-right">{BUSINESS_INFO.legalStatus}</dd>
            </div>
            <div className="py-2.5 flex justify-between gap-4">
              <dt className="text-zinc-500">GSTIN</dt>
              <dd className="font-mono font-bold text-brand-red text-right tabular-nums">
                {BUSINESS_INFO.gstin}
              </dd>
            </div>
            <div className="py-2.5 flex justify-between gap-4">
              <dt className="text-zinc-500">GST Registration Year</dt>
              <dd className="font-mono font-semibold text-ink text-right tabular-nums">
                {BUSINESS_INFO.gstRegistrationYear} ({BUSINESS_INFO.yearsExperience})
              </dd>
            </div>
            <div className="py-2.5 flex justify-between gap-4">
              <dt className="text-zinc-500">Authorized Dealerships</dt>
              <dd className="font-semibold text-ink text-right">Wonder & UltraTech Cement</dd>
            </div>
            <div className="py-2.5 flex justify-between gap-4">
              <dt className="text-zinc-500">Store Address</dt>
              <dd className="font-medium text-ink text-right max-w-[240px]">
                {BUSINESS_INFO.addressFull}
              </dd>
            </div>
            <div className="py-2.5 flex justify-between gap-4">
              <dt className="text-zinc-500">Hours</dt>
              <dd className="font-semibold text-ink text-right">{BUSINESS_INFO.hoursEn}</dd>
            </div>
          </dl>
        </div>

        {/* Official Verbatim 5-Row HSN Directory */}
        <div className="lg:col-span-7 ui-card p-5 sm:p-6 space-y-4">
          <div>
            <span className="text-xs font-semibold text-brand-red">
              {lang === 'hi' ? 'पंजीकृत कमोडिटी स्कोप' : 'Registered Commodity Scope'}
            </span>
            <h2 className="font-display font-bold text-lg text-ink mt-0.5">
              {lang === 'hi' ? 'आधिकारिक 5-कोड HSN तालिका' : 'Official 5-Code HSN Directory'}
            </h2>
          </div>

          <div className="divide-y divide-zinc-200">
            {HSN_RECORDS.map((row) => (
              <div key={row.code} className="py-3 first:pt-0 last:pb-0 flex items-start gap-3.5">
                <span className="px-2.5 py-1 rounded bg-zinc-900 font-mono font-bold text-xs text-brand-yellow shrink-0 tabular-nums">
                  {row.code}
                </span>
                <p className="text-xs sm:text-[13px] text-zinc-700 leading-relaxed">
                  {row.verbatimDescription}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
