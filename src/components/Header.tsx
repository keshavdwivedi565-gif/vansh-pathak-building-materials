import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Phone, Menu, X, ClipboardList, MessageSquare } from 'lucide-react';
import { BUSINESS_INFO, buildWhatsAppUrl, getStoreOpenStatus } from '../data/businessData';
import { useLanguage } from '../context/LanguageContext';
import { useParchi } from '../context/ParchiContext';

const NAV_ITEMS = [
  { to: '/', en: 'Home', hi: 'होम' },
  { to: '/materials', en: 'Materials Catalog', hi: 'मटेरियल कैटलॉग' },
  { to: '/cement-dealership', en: 'Cement Dealership', hi: 'सीमेंट डीलरशिप' },
  { to: '/transport', en: 'Transport Services', hi: 'ट्रांसपोर्ट सेवाएँ' },
  { to: '/grains-trading', en: 'Grains Agency', hi: 'अनाज एजेंसी' },
  { to: '/estimator', en: 'Quantity Estimator', hi: 'क्वांटिटी एस्टिमेटर' },
  { to: '/about', en: 'About & GST', hi: 'फर्म व GST' },
  { to: '/contact', en: 'Contact & Map', hi: 'संपर्क व मैप' },
];

export function BrandMark({ className = 'w-9 h-9' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect width="40" height="40" rx="10" fill="#B91C1C" />
      <path d="M9 28L20 11L31 28H25.2L20 19.8L14.8 28H9Z" fill="#FFFFFF" />
      <rect x="9" y="30" width="22" height="3.5" rx="1.75" fill="#F5B800" />
    </svg>
  );
}

export function Header() {
  const { lang, toggleLang } = useLanguage();
  const { totalItemsCount, openDrawer } = useParchi();
  const [menuOpen, setMenuOpen] = useState(false);
  const [openStatus, setOpenStatus] = useState(() => getStoreOpenStatus());
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setOpenStatus(getStoreOpenStatus());
    }, 60000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <header className="sticky top-0 z-40 bg-surface border-b border-line-subtle shadow-sm">
      {/* Signature Wonder-Crimson & UltraTech-Gold Top Rule */}
      <div className="h-1 w-full flex" aria-hidden="true">
        <div className="w-2/3 bg-brand-red" />
        <div className="w-1/3 bg-brand-yellow" />
      </div>

      {/* Row 1: Full Brand Lockup + Live Status + Direct Controls (100% Crisp Light Surface) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
        <Link to="/" className="flex items-center gap-3 min-w-0">
          <BrandMark className="w-9 h-9 sm:w-10 sm:h-10 shrink-0" />
          <div className="min-w-0 leading-tight">
            <span className="block font-display font-bold text-[15px] sm:text-lg text-ink truncate">
              {lang === 'hi' ? BUSINESS_INFO.nameHi : BUSINESS_INFO.name}
            </span>
            <span className="hidden sm:block text-xs text-ink-secondary truncate mt-0.5">
              {lang === 'hi'
                ? `प्रोप्राइटर: ${BUSINESS_INFO.proprietorHi} • GSTIN: ${BUSINESS_INFO.gstin}`
                : `Proprietor: ${BUSINESS_INFO.proprietor} • GSTIN: ${BUSINESS_INFO.gstin}`}
            </span>
          </div>
        </Link>

        <div className="flex items-center gap-2 shrink-0">
          {/* Live IST Open Pill */}
          <div className="hidden xl:inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-muted border border-line-subtle text-xs font-medium text-ink">
            <span
              className={`w-2 h-2 rounded-full ${
                openStatus.isOpen ? 'bg-emerald-500' : 'bg-amber-500'
              }`}
              aria-hidden="true"
            />
            <span>{lang === 'hi' ? 'खुला: 8 AM – 8 PM (7 दिन)' : 'Open 8 AM – 8 PM • 7 Days'}</span>
          </div>

          {/* Direct Phone Call */}
          <a
            href={`tel:+91${BUSINESS_INFO.phoneRaw}`}
            className="hidden sm:inline-flex h-9 px-3.5 rounded-lg border border-line-strong hover:bg-muted bg-surface text-ink font-mono font-semibold text-xs items-center gap-1.5 transition-colors tabular-nums"
          >
            <Phone className="w-3.5 h-3.5 text-brand-red" aria-hidden="true" />
            <span>{BUSINESS_INFO.phoneDisplay}</span>
          </a>

          {/* Language Switch */}
          <button
            type="button"
            onClick={toggleLang}
            className="h-9 px-3 rounded-lg border border-line-subtle hover:border-line-strong bg-surface text-ink text-xs font-semibold transition-colors cursor-pointer"
            aria-label={lang === 'en' ? 'Switch to Hindi' : 'Switch to English'}
          >
            {lang === 'en' ? 'हिन्दी' : 'EN'}
          </button>

          {/* Requirement Slip Trigger */}
          <button
            type="button"
            onClick={openDrawer}
            className="h-9 px-3.5 rounded-lg bg-brand-red hover:bg-brand-redHover text-white font-semibold text-xs sm:text-sm inline-flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <ClipboardList className="w-3.5 h-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">
              {lang === 'hi' ? 'मटेरियल पर्ची' : 'Requirement Slip'}
            </span>
            <span className="sm:hidden">{lang === 'hi' ? 'पर्ची' : 'Slip'}</span>
            {totalItemsCount > 0 && (
              <span className="ml-0.5 px-1.5 py-0.5 rounded-full bg-brand-yellow text-ink font-mono text-[11px] font-bold leading-none tabular-nums">
                {totalItemsCount}
              </span>
            )}
          </button>

          {/* Mobile Hamburger (< 768px) */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="md:hidden h-9 w-9 rounded-lg border border-line-subtle hover:bg-muted bg-surface text-ink inline-flex items-center justify-center cursor-pointer"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {menuOpen ? (
              <X className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Menu className="w-4 h-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Row 2: Clean Spacious Corporate Navigation Bar (>= 768px — Never Wraps or Collides) */}
      <div className="hidden md:block bg-muted border-t border-line-subtle">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-11 flex items-center justify-between gap-4">
          <nav
            aria-label="Primary navigation"
            className="flex items-center gap-1 overflow-x-auto no-scrollbar"
          >
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `shrink-0 px-3 py-1.5 rounded-md text-xs lg:text-[13px] transition-colors ${
                    isActive
                      ? 'bg-surface text-brand-red font-semibold shadow-sm border border-line-subtle'
                      : 'text-ink-secondary hover:text-ink hover:bg-surface font-medium'
                  }`
                }
              >
                {lang === 'hi' ? item.hi : item.en}
              </NavLink>
            ))}
          </nav>

          <a
            href={buildWhatsAppUrl(
              `Namaste ${BUSINESS_INFO.proprietor} ji (${BUSINESS_INFO.name}), I would like to enquire.`
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden lg:inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold text-brand-red hover:text-brand-redHover"
          >
            <MessageSquare className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{lang === 'hi' ? 'व्हाट्सएप संपर्क' : 'WhatsApp Desk'}</span>
          </a>
        </div>
      </div>

      {/* Mobile Full Menu (< 768px) */}
      {menuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-line-subtle bg-surface px-4 py-4 space-y-3 shadow-sheet"
        >
          <div className="grid grid-cols-2 gap-1.5">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `min-h-[44px] px-3 py-2 rounded-lg text-xs sm:text-sm flex items-center transition-colors ${
                    isActive
                      ? 'bg-red-50 text-brand-red font-semibold border border-red-200'
                      : 'bg-canvas text-ink hover:bg-muted font-medium'
                  }`
                }
              >
                {lang === 'hi' ? item.hi : item.en}
              </NavLink>
            ))}
          </div>

          <div className="pt-2 border-t border-line-subtle flex items-center justify-between text-xs text-ink-secondary">
            <span>{BUSINESS_INFO.hoursEn}</span>
            <a
              href={`tel:+91${BUSINESS_INFO.phoneRaw}`}
              className="font-mono font-semibold text-brand-red tabular-nums"
            >
              {BUSINESS_INFO.phoneDisplay}
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
