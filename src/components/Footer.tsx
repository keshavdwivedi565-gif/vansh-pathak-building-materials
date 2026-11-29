import { Link } from 'react-router-dom';
import { Phone, MapPin, Clock, ExternalLink, MessageSquare, ClipboardList } from 'lucide-react';
import { BUSINESS_INFO, CATEGORIES } from '../data/businessData';
import { useLanguage } from '../context/LanguageContext';
import { useParchi } from '../context/ParchiContext';
import { BrandMark } from './Header';

export function Footer() {
  const { lang, t } = useLanguage();
  const { openDrawer, openEnquiry, totalItemsCount } = useParchi();

  return (
    <footer className="bg-muted border-t border-line-strong text-ink">
      {/* Signature Red & Warm-Gold Accent Bar */}
      <div className="h-[3px] w-full flex" aria-hidden="true">
        <div className="w-2/3 bg-brand-red" />
        <div className="w-1/3 bg-brand-yellow" />
      </div>

      {/* Top Identity & Quick Action Row */}
      <div className="bg-surface border-b border-line-subtle">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-7 flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div className="flex items-center gap-3.5">
            <BrandMark className="w-11 h-11 shrink-0" />
            <div>
              <h2 className="font-display font-bold text-lg sm:text-xl text-ink leading-snug">
                {lang === 'hi' ? BUSINESS_INFO.nameHi : BUSINESS_INFO.name}
              </h2>
              <p className="text-xs sm:text-sm text-ink-secondary">
                {lang === 'hi'
                  ? `प्रोप्राइटर: ${BUSINESS_INFO.proprietorHi} • GSTIN: ${BUSINESS_INFO.gstin} (पंजीकृत ${BUSINESS_INFO.gstRegistrationYear})`
                  : `Proprietor: ${BUSINESS_INFO.proprietor} • GSTIN: ${BUSINESS_INFO.gstin} (Reg. ${BUSINESS_INFO.gstRegistrationYear})`}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <a
              href={`tel:+91${BUSINESS_INFO.phoneRaw}`}
              className="h-10 px-4 rounded-md bg-brand-red hover:bg-brand-redHover text-white font-semibold text-sm inline-flex items-center gap-2 transition-colors"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              <span className="font-mono tabular-nums">{BUSINESS_INFO.phoneDisplay}</span>
            </a>

            <button
              type="button"
              onClick={() => openEnquiry()}
              className="h-10 px-4 rounded-md bg-brand-yellow hover:bg-brand-yellowDeep text-ink font-semibold text-sm inline-flex items-center gap-2 transition-colors cursor-pointer"
            >
              <MessageSquare className="w-4 h-4" aria-hidden="true" />
              <span>{lang === 'hi' ? 'व्यापारिक पूछताछ' : 'Business Enquiry'}</span>
            </button>

            <button
              type="button"
              onClick={openDrawer}
              className="h-10 px-3.5 rounded-md border border-line-strong bg-surface hover:bg-muted text-ink font-semibold text-sm inline-flex items-center gap-2 transition-colors cursor-pointer"
            >
              <ClipboardList className="w-4 h-4 text-brand-red" aria-hidden="true" />
              <span>
                {lang === 'hi' ? 'पर्ची' : 'Slip'}{' '}
                {totalItemsCount > 0 ? `(${totalItemsCount})` : ''}
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Balanced 3-Column Corporate Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 md:grid-cols-3 gap-10">
        {/* Column 1: Pages & Divisions */}
        <div className="space-y-3.5">
          <h3 className="font-display font-bold text-xs uppercase tracking-wider text-brand-red">
            {lang === 'hi' ? 'नेविगेशन एवं विभाग' : 'Corporate Navigation'}
          </h3>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm font-medium text-ink-secondary">
            <li>
              <Link to="/" className="hover:text-brand-red transition-colors">
                {lang === 'hi' ? 'होम' : 'Home'}
              </Link>
            </li>
            <li>
              <Link to="/materials" className="hover:text-brand-red transition-colors">
                {lang === 'hi' ? 'मटेरियल कैटलॉग' : 'Materials Catalog'}
              </Link>
            </li>
            <li>
              <Link to="/cement-dealership" className="hover:text-brand-red transition-colors">
                {lang === 'hi' ? 'सीमेंट डीलरशिप' : 'Cement Dealership'}
              </Link>
            </li>
            <li>
              <Link to="/transport" className="hover:text-brand-red transition-colors">
                {lang === 'hi' ? 'ट्रांसपोर्ट सेवाएँ' : 'Transport Services'}
              </Link>
            </li>
            <li>
              <Link to="/grains-trading" className="hover:text-brand-red transition-colors">
                {lang === 'hi' ? 'अनाज एजेंसी' : 'Grains Agency'}
              </Link>
            </li>
            <li>
              <Link to="/estimator" className="hover:text-brand-red transition-colors">
                {lang === 'hi' ? 'क्वांटिटी एस्टिमेटर' : 'Quantity Estimator'}
              </Link>
            </li>
            <li>
              <Link to="/about" className="hover:text-brand-red transition-colors">
                {lang === 'hi' ? 'फर्म व GST' : 'About & GST'}
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-brand-red transition-colors">
                {lang === 'hi' ? 'संपर्क व मैप' : 'Contact & Map'}
              </Link>
            </li>
          </ul>
        </div>

        {/* Column 2: All 9 Verified Material Categories */}
        <div className="space-y-3.5">
          <h3 className="font-display font-bold text-xs uppercase tracking-wider text-brand-red">
            {lang === 'hi' ? '9 निर्माण सामग्री श्रेणियाँ' : '9 Material Categories'}
          </h3>
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <Link
                key={cat.slug}
                to={`/materials?category=${cat.slug}`}
                className="px-2.5 py-1.5 rounded-md bg-surface hover:border-brand-red border border-line-subtle text-xs font-medium text-ink hover:text-brand-red transition-colors"
              >
                {t(cat.name)}
              </Link>
            ))}
          </div>
        </div>

        {/* Column 3: Verified Location, Hours & Google Maps */}
        <div className="space-y-3.5">
          <h3 className="font-display font-bold text-xs uppercase tracking-wider text-brand-red">
            {lang === 'hi' ? 'पता एवं संपर्क' : 'Registered Address & Hours'}
          </h3>
          <div className="space-y-2.5 text-sm text-ink-secondary">
            <p className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-brand-red shrink-0 mt-1" aria-hidden="true" />
              <span>
                <span className="block text-ink font-semibold">{BUSINESS_INFO.addressFull}</span>
                <span className="text-xs">{BUSINESS_INFO.addressRegion}</span>
              </span>
            </p>
            <p className="flex items-start gap-2.5">
              <Clock className="w-4 h-4 text-brand-red shrink-0 mt-1" aria-hidden="true" />
              <span className="text-ink font-medium">
                {lang === 'hi' ? BUSINESS_INFO.hoursHi : BUSINESS_INFO.hoursEn}
              </span>
            </p>
            <p className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-brand-red shrink-0" aria-hidden="true" />
              <a
                href={`tel:+91${BUSINESS_INFO.phoneRaw}`}
                className="font-mono font-semibold text-ink hover:text-brand-red tabular-nums"
              >
                {BUSINESS_INFO.phoneDisplay}
              </a>
            </p>
            <div className="pt-1">
              <a
                href={BUSINESS_INFO.googleMapsPlaceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-red hover:underline"
              >
                <span>{lang === 'hi' ? 'गूगल मैप्स में देखें' : 'View on Google Maps'}</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Statutory Bar */}
      <div className="border-t border-line-subtle bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-ink-secondary">
          <p>
            © {new Date().getFullYear()} <strong className="text-ink">{BUSINESS_INFO.name}</strong>{' '}
            • {BUSINESS_INFO.legalStatus} • {BUSINESS_INFO.natureOfBusiness} (GST Reg.{' '}
            {BUSINESS_INFO.gstRegistrationYear})
          </p>
          <p className="font-mono font-medium text-ink tabular-nums">
            HSN 2517 • 2523 • 7214 • 7217 • 7318
          </p>
        </div>
      </div>
    </footer>
  );
}
