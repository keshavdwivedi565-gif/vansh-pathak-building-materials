import { Link } from 'react-router-dom';
import { Phone, ExternalLink, MessageSquare, ClipboardList } from 'lucide-react';
import { BUSINESS_INFO, CATEGORIES, buildWhatsAppUrl } from '../data/businessData';
import { MEDIA_ASSETS } from '../data/mediaAssets';
import { useLanguage } from '../context/LanguageContext';
import { useParchi } from '../context/ParchiContext';
import { BrandMark } from './Header';

export function Footer() {
  const { lang, t } = useLanguage();
  const { openDrawer, totalItemsCount } = useParchi();

  return (
    <footer className="bg-[#141518] text-zinc-200 border-t border-zinc-800">
      {/* Compact Photographic Action Strip */}
      <div className="photo-band border-b border-zinc-800">
        <img
          src={MEDIA_ASSETS.heroStructural}
          alt=""
          aria-hidden="true"
          className="photo-band-img opacity-25"
        />
        <div className="photo-scrim-banner" aria-hidden="true" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <BrandMark className="w-10 h-10 shrink-0" />
            <div>
              <h2 className="font-display font-bold text-base sm:text-lg text-white leading-tight">
                {lang === 'hi' ? BUSINESS_INFO.nameHi : BUSINESS_INFO.name}
              </h2>
              <p className="text-xs text-zinc-300 mt-0.5">
                {lang === 'hi'
                  ? `प्रोप्राइटर: ${BUSINESS_INFO.proprietorHi} · GSTIN ${BUSINESS_INFO.gstin} · सुबह 8 – रात 8 (सातों दिन)`
                  : `Proprietor: ${BUSINESS_INFO.proprietor} · GSTIN ${BUSINESS_INFO.gstin} · Open 8 AM – 8 PM (All 7 Days)`}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <a
              href={`tel:+91${BUSINESS_INFO.phoneRaw}`}
              className="h-10 px-4 rounded-lg bg-brand-red hover:bg-brand-redHover text-white font-semibold text-xs sm:text-sm inline-flex items-center gap-1.5 transition-colors whitespace-nowrap"
            >
              <Phone className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="font-mono tabular-nums">{BUSINESS_INFO.phoneDisplay}</span>
            </a>

            <a
              href={buildWhatsAppUrl(
                `Namaste ${BUSINESS_INFO.proprietor} ji (${BUSINESS_INFO.name}), I would like to enquire.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="h-10 px-4 rounded-lg bg-brand-yellow hover:bg-brand-yellowDeep text-ink font-semibold text-xs sm:text-sm inline-flex items-center gap-1.5 transition-colors whitespace-nowrap"
            >
              <MessageSquare className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{lang === 'hi' ? 'व्हाट्सएप' : 'WhatsApp'}</span>
            </a>

            <button
              type="button"
              onClick={openDrawer}
              className="h-10 px-3.5 rounded-lg bg-white/10 hover:bg-white/20 text-white font-semibold text-xs sm:text-sm inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
            >
              <ClipboardList className="w-3.5 h-3.5 text-brand-yellow" aria-hidden="true" />
              <span>
                {lang === 'hi' ? 'पर्ची' : 'Slip'}
                {totalItemsCount > 0 ? ` (${totalItemsCount})` : ''}
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Compact 3-Column Navigation & Verified Info */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 grid grid-cols-1 md:grid-cols-3 gap-8 text-sm">
        <div className="space-y-3">
          <h3 className="font-display font-semibold text-xs text-brand-yellow">
            {lang === 'hi' ? 'विभाग एवं टूल्स' : 'Divisions & Tools'}
          </h3>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-xs sm:text-[13px] text-zinc-300">
            <li>
              <Link to="/" className="hover:text-white transition-colors">
                {lang === 'hi' ? 'होम' : 'Home'}
              </Link>
            </li>
            <li>
              <Link to="/materials" className="hover:text-white transition-colors">
                {lang === 'hi' ? 'मटेरियल कैटलॉग' : 'Materials Catalog'}
              </Link>
            </li>
            <li>
              <Link to="/cement-dealership" className="hover:text-white transition-colors">
                {lang === 'hi' ? 'सीमेंट डीलरशिप' : 'Cement Dealership'}
              </Link>
            </li>
            <li>
              <Link to="/estimator" className="hover:text-white transition-colors">
                {lang === 'hi' ? 'क्वांटिटी एस्टिमेटर' : 'Quantity Estimator'}
              </Link>
            </li>
            <li>
              <Link to="/transport" className="hover:text-white transition-colors">
                {lang === 'hi' ? 'ट्रांसपोर्ट सेवाएँ' : 'Transport Services'}
              </Link>
            </li>
            <li>
              <Link to="/grains-trading" className="hover:text-white transition-colors">
                {lang === 'hi' ? 'अनाज एजेंसी' : 'Grains Agency'}
              </Link>
            </li>
            <li>
              <Link to="/about" className="hover:text-white transition-colors">
                {lang === 'hi' ? 'फर्म व GSTIN' : 'About & GSTIN'}
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-white transition-colors">
                {lang === 'hi' ? 'संपर्क व मैप' : 'Contact & Map'}
              </Link>
            </li>
          </ul>
        </div>

        <div className="space-y-3">
          <h3 className="font-display font-semibold text-xs text-brand-yellow">
            {lang === 'hi' ? '9 मटेरियल श्रेणियाँ' : '9 Material Categories'}
          </h3>
          <div className="flex flex-wrap gap-x-3 gap-y-1.5 text-xs text-zinc-300">
            {CATEGORIES.map((cat, idx) => (
              <span key={cat.slug} className="inline-flex items-center gap-3">
                <Link
                  to={`/materials?category=${cat.slug}`}
                  className="hover:text-brand-yellow transition-colors"
                >
                  {t(cat.name)}
                </Link>
                {idx < CATEGORIES.length - 1 && (
                  <span className="text-zinc-600" aria-hidden="true">
                    /
                  </span>
                )}
              </span>
            ))}
          </div>
        </div>

        <div className="space-y-2.5 text-xs sm:text-[13px] text-zinc-300">
          <h3 className="font-display font-semibold text-xs text-brand-yellow">
            {lang === 'hi' ? 'स्टोर एवं यार्ड का पता' : 'Store & Yard Location'}
          </h3>
          <p className="text-white font-medium leading-relaxed">{BUSINESS_INFO.addressFull}</p>
          <p className="text-zinc-400">
            {BUSINESS_INFO.addressRegion} · {lang === 'hi' ? BUSINESS_INFO.hoursHi : BUSINESS_INFO.hoursEn}
          </p>
          <a
            href={BUSINESS_INFO.googleMapsPlaceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-yellow hover:underline pt-0.5"
          >
            <span>{lang === 'hi' ? 'गूगल मैप्स दिशा-निर्देश' : 'Open in Google Maps'}</span>
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Statutory Footer Line */}
      <div className="border-t border-zinc-800/80 bg-[#0e0f12]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-zinc-400">
          <p>
            © {new Date().getFullYear()} <strong className="text-zinc-200">{BUSINESS_INFO.name}</strong>{' '}
            · {BUSINESS_INFO.legalStatus} · {BUSINESS_INFO.natureOfBusiness} (GST Reg.{' '}
            {BUSINESS_INFO.gstRegistrationYear})
          </p>
          <p className="font-mono text-zinc-300 tabular-nums">
            HSN 2517 · 2523 · 7214 · 7217 · 7318
          </p>
        </div>
      </div>
    </footer>
  );
}
