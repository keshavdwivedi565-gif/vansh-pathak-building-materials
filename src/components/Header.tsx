import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, ClipboardList, Phone } from 'lucide-react';
import { BUSINESS_INFO } from '../data/businessData';
import { useLanguage } from '../context/LanguageContext';
import { useParchi } from '../context/ParchiContext';

const PRIMARY_NAV = [
  { to: '/materials', en: 'Catalog', hi: 'कैटलॉग' },
  { to: '/cement-dealership', en: 'Cement', hi: 'सीमेंट' },
  { to: '/estimator', en: 'Estimator', hi: 'एस्टिमेटर' },
  { to: '/transport', en: 'Transport', hi: 'ट्रांसपोर्ट' },
  { to: '/grains-trading', en: 'Grains', hi: 'अनाज' },
  { to: '/contact', en: 'Contact', hi: 'संपर्क' },
];

const MOBILE_ALL_NAV = [
  { to: '/', en: 'Home', hi: 'होम' },
  { to: '/materials', en: 'Materials Catalog', hi: 'मटेरियल कैटलॉग' },
  { to: '/cement-dealership', en: 'Cement Dealership', hi: 'सीमेंट डीलरशिप' },
  { to: '/estimator', en: 'Quantity Estimator', hi: 'क्वांटिटी एस्टिमेटर' },
  { to: '/transport', en: 'Transport Services', hi: 'ट्रांसपोर्ट सेवाएँ' },
  { to: '/grains-trading', en: 'Grains Agency', hi: 'अनाज एजेंसी' },
  { to: '/about', en: 'About & GSTIN', hi: 'फर्म व GST' },
  { to: '/contact', en: 'Contact & Map', hi: 'संपर्क व मैप' },
];

export function BrandMark({ className = 'w-8 h-8' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect width="40" height="40" rx="8" fill="#B91C1C" />
      <path d="M9 28L20 10L31 28H25.2L20 19.2L14.8 28H9Z" fill="#FFFFFF" />
      <rect x="9" y="30.5" width="22" height="3.5" rx="1.5" fill="#F5B800" />
    </svg>
  );
}

export function Header() {
  const { lang, toggleLang } = useLanguage();
  const { totalItemsCount, openDrawer } = useParchi();
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-zinc-200">
      {/* Wonder Crimson + UltraTech Gold signature top trim */}
      <div className="h-[3px] w-full flex" aria-hidden="true">
        <div className="w-2/3 bg-brand-red" />
        <div className="w-1/3 bg-brand-yellow" />
      </div>

      {/* Single-Row Three-Zone Header (56px mobile, 60px desktop) */}
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-14 sm:h-[60px] flex items-center justify-between gap-2 sm:gap-4 lg:gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <Link
          to="/"
          className="inline-flex items-center gap-2 min-w-0 shrink group"
        >
          <BrandMark className="w-8 h-8 shrink-0" />
          <span className="font-display font-bold text-[14px] sm:text-[17px] tracking-tight text-ink group-hover:text-brand-red transition-colors truncate whitespace-nowrap">
            <span className="sm:hidden">
              {lang === 'hi' ? 'वंश पाठक मटेरियल' : 'Vansh Pathak'}
            </span>
            <span className="hidden sm:inline">
              {lang === 'hi' ? BUSINESS_INFO.nameHi : BUSINESS_INFO.name}
            </span>
          </span>
        </Link>

        {/* Zone 2: Clean Single-Line Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-6 text-[13.5px] font-semibold"
        >
          {PRIMARY_NAV.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `relative py-1 whitespace-nowrap shrink-0 transition-colors ${
                  isActive
                    ? 'text-brand-red after:content-[""] after:absolute after:inset-x-0 after:-bottom-[19px] after:h-[2px] after:bg-brand-red'
                    : 'text-zinc-600 hover:text-ink'
                }`
              }
            >
              {lang === 'hi' ? item.hi : item.en}
            </NavLink>
          ))}
        </nav>

        {/* Zone 3: Language Switch + Primary Action (Requirement Slip) */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={toggleLang}
            className="h-9 px-2.5 rounded-lg text-xs font-semibold text-zinc-700 hover:text-ink hover:bg-zinc-100 border border-zinc-200 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            aria-label={lang === 'en' ? 'Switch to Hindi' : 'Switch to English'}
          >
            {lang === 'en' ? 'हिन्दी' : 'EN'}
          </button>

          <button
            type="button"
            onClick={openDrawer}
            className="h-9 px-2.5 sm:px-3.5 rounded-lg bg-brand-red hover:bg-brand-redHover text-white font-semibold text-xs sm:text-[13px] inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <ClipboardList className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span className="hidden sm:inline">
              {lang === 'hi' ? 'मटेरियल पर्ची' : 'Requirement Slip'}
            </span>
            <span className="sm:hidden">{lang === 'hi' ? 'पर्ची' : 'Slip'}</span>
            {totalItemsCount > 0 && (
              <span className="ml-0.5 px-1.5 py-0.5 rounded bg-brand-yellow text-ink font-mono text-[11px] font-bold leading-none tabular-nums">
                {totalItemsCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="lg:hidden h-9 w-9 rounded-lg border border-zinc-200 hover:bg-zinc-100 text-ink inline-flex items-center justify-center cursor-pointer shrink-0"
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

      {/* Responsive Drawer (< 1024px) */}
      {menuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="lg:hidden border-t border-zinc-200 bg-white px-4 py-3 space-y-3 shadow-lg"
        >
          <div className="grid grid-cols-2 gap-1.5">
            {MOBILE_ALL_NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `min-h-[42px] px-3 py-2 rounded-lg text-xs sm:text-sm flex items-center transition-colors ${
                    isActive
                      ? 'bg-red-50 text-brand-red font-semibold border border-red-200'
                      : 'bg-zinc-50 text-ink hover:bg-zinc-100 font-medium'
                  }`
                }
              >
                {lang === 'hi' ? item.hi : item.en}
              </NavLink>
            ))}
          </div>

          <div className="pt-2 border-t border-zinc-200 flex items-center justify-between text-xs text-zinc-600">
            <span>{lang === 'hi' ? 'सुबह 8 – रात 8 · सातों दिन' : 'Open 8 AM – 8 PM · All 7 Days'}</span>
            <a
              href={`tel:+91${BUSINESS_INFO.phoneRaw}`}
              className="inline-flex items-center gap-1 font-mono font-semibold text-brand-red tabular-nums"
            >
              <Phone className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{BUSINESS_INFO.phoneDisplay}</span>
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
