import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import {
  Phone,
  Menu,
  X,
  ClipboardList,
  MessageSquare,
  MapPin,
  ChevronDown,
} from 'lucide-react';
import { BUSINESS_INFO, CATEGORIES, getStoreOpenStatus } from '../data/businessData';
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
      <rect width="40" height="40" rx="6" fill="#B91C1C" />
      <path d="M9 28L20 10.5L31 28H25.2L20 19.6L14.8 28H9Z" fill="#FFFFFF" />
      <rect x="9" y="30.5" width="22" height="3" rx="1" fill="#F5B800" />
    </svg>
  );
}

export function Header() {
  const { lang, toggleLang, t } = useLanguage();
  const { totalItemsCount, openDrawer, openEnquiry } = useParchi();
  const [menuOpen, setMenuOpen] = useState(false);
  const [openStatus, setOpenStatus] = useState(() => getStoreOpenStatus());
  const location = useLocation();
  const navigate = useNavigate();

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
    <header className="sticky top-0 z-40 bg-surface border-b border-line-strong shadow-sm">
      {/* Signature Wonder-Crimson & UltraTech-Gold Architectural Top Rule */}
      <div className="h-[3px] w-full flex" aria-hidden="true">
        <div className="w-2/3 bg-brand-red" />
        <div className="w-1/3 bg-brand-yellow" />
      </div>

      {/* Top Executive Trust & Contact Strip (High-Contrast Light Stone) */}
      <div className="bg-muted border-b border-line-subtle text-xs text-ink-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <span className="inline-flex items-center gap-1.5 font-medium text-ink truncate">
              <span
                className={`w-2 h-2 rounded-sm shrink-0 ${
                  openStatus.isOpen ? 'bg-emerald-600' : 'bg-amber-600'
                }`}
                aria-hidden="true"
              />
              <span>{lang === 'hi' ? BUSINESS_INFO.hoursHi : BUSINESS_INFO.hoursEn}</span>
            </span>
            <span className="hidden lg:inline text-line-strong">|</span>
            <span className="hidden lg:inline-flex items-center gap-1 truncate">
              <MapPin className="w-3.5 h-3.5 text-brand-red shrink-0" aria-hidden="true" />
              <span>Dehgawan, Sahaswan (Budaun, UP 243638)</span>
            </span>
          </div>

          <div className="flex items-center gap-3.5 shrink-0">
            <span className="hidden md:inline font-mono text-ink tabular-nums">
              GSTIN: <strong>{BUSINESS_INFO.gstin}</strong>
            </span>
            <a
              href={`tel:+91${BUSINESS_INFO.phoneRaw}`}
              className="font-mono font-bold text-brand-red hover:underline inline-flex items-center gap-1.5 tabular-nums"
            >
              <Phone className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{BUSINESS_INFO.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Corporate Identity & Actions Row */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
        <Link to="/" className="flex items-center gap-3 min-w-0">
          <BrandMark className="w-9 h-9 sm:w-10 sm:h-10 shrink-0" />
          <div className="min-w-0 leading-tight">
            <span className="block font-display font-bold text-[15px] sm:text-lg text-ink truncate">
              {lang === 'hi' ? BUSINESS_INFO.nameHi : BUSINESS_INFO.name}
            </span>
            <span className="hidden sm:block text-xs text-ink-secondary truncate mt-0.5">
              {lang === 'hi'
                ? `प्रोप्राइटर: ${BUSINESS_INFO.proprietorHi} • वंडर व अल्ट्राटेक सीमेंट, ट्रांसपोर्ट व अनाज एजेंसी`
                : `Proprietor: ${BUSINESS_INFO.proprietor} • Authorized Wonder & UltraTech Cement Dealer`}
            </span>
          </div>
        </Link>

        <div className="flex items-center gap-2 shrink-0">
          {/* Language Switch */}
          <button
            type="button"
            onClick={toggleLang}
            className="h-9 px-3 rounded-md border border-line-strong hover:bg-muted bg-surface text-ink text-xs font-semibold transition-colors cursor-pointer"
            aria-label={lang === 'en' ? 'Switch to Hindi' : 'Switch to English'}
          >
            {lang === 'en' ? 'हिन्दी' : 'EN'}
          </button>

          {/* Requirement Shortlist / Slip Trigger */}
          <button
            type="button"
            onClick={openDrawer}
            className="h-9 px-3 rounded-md border border-line-strong hover:bg-muted bg-surface text-ink font-semibold text-xs inline-flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <ClipboardList className="w-3.5 h-3.5 text-brand-red" aria-hidden="true" />
            <span className="hidden lg:inline">
              {lang === 'hi' ? 'मटेरियल पर्ची' : 'Requirement Slip'}
            </span>
            <span className="lg:hidden">{lang === 'hi' ? 'पर्ची' : 'Slip'}</span>
            {totalItemsCount > 0 && (
              <span className="ml-0.5 px-1.5 py-0.5 rounded-sm bg-brand-yellow text-ink font-mono text-[11px] font-bold leading-none tabular-nums">
                {totalItemsCount}
              </span>
            )}
          </button>

          {/* Primary Structured Business Enquiry CTA */}
          <button
            type="button"
            onClick={() => openEnquiry()}
            className="hidden sm:inline-flex h-9 px-4 rounded-md bg-brand-red hover:bg-brand-redHover text-white font-semibold text-xs sm:text-sm items-center gap-1.5 transition-colors cursor-pointer"
          >
            <MessageSquare className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{lang === 'hi' ? 'व्यापारिक पूछताछ' : 'Business Enquiry'}</span>
          </button>

          {/* Mobile Hamburger (< 768px) */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="md:hidden h-9 w-9 rounded-md border border-line-strong hover:bg-muted bg-surface text-ink inline-flex items-center justify-center cursor-pointer"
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

      {/* Desktop Corporate Navigation Bar + Quick Category Dropdown (>= 768px) */}
      <div className="hidden md:block bg-surface border-t border-line-subtle">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-11 flex items-center justify-between gap-4">
          <nav
            aria-label="Primary navigation"
            className="flex items-center gap-0.5 overflow-x-auto no-scrollbar"
          >
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `shrink-0 px-3 py-1.5 rounded-md text-xs lg:text-[13px] transition-colors ${
                    isActive
                      ? 'bg-red-50 text-brand-red font-semibold border border-red-200'
                      : 'text-ink-secondary hover:text-ink hover:bg-muted font-medium'
                  }`
                }
              >
                {lang === 'hi' ? item.hi : item.en}
              </NavLink>
            ))}
          </nav>

          {/* Quick Category Jump Dropdown */}
          <div className="hidden xl:flex items-center shrink-0 relative">
            <select
              aria-label="Quick jump to material category"
              defaultValue=""
              onChange={(e) => {
                const slug = e.target.value;
                if (slug) {
                  navigate(`/materials?category=${slug}`);
                  e.currentTarget.value = '';
                }
              }}
              className="h-8 pl-2.5 pr-7 rounded-md border border-line-subtle hover:border-line-strong bg-muted text-xs font-semibold text-ink cursor-pointer appearance-none"
            >
              <option value="" disabled>
                {lang === 'hi' ? 'श्रेणी चुनें (9)...' : 'Jump to Category (9)...'}
              </option>
              {CATEGORIES.map((c) => (
                <option key={c.slug} value={c.slug}>
                  {t(c.name)} (HSN {c.hsnCode})
                </option>
              ))}
            </select>
            <ChevronDown
              className="w-3.5 h-3.5 text-ink-secondary pointer-events-none -ml-5"
              aria-hidden="true"
            />
          </div>
        </div>
      </div>

      {/* Mobile Full Menu (< 768px) */}
      {menuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-line-subtle bg-surface px-4 py-4 space-y-3 shadow-sheet animate-view-enter"
        >
          <div className="grid grid-cols-2 gap-1.5">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `min-h-[42px] px-3 py-2 rounded-md text-xs sm:text-sm flex items-center transition-colors ${
                    isActive
                      ? 'bg-red-50 text-brand-red font-semibold border border-red-200'
                      : 'bg-canvas text-ink hover:bg-muted font-medium border border-line-subtle'
                  }`
                }
              >
                {lang === 'hi' ? item.hi : item.en}
              </NavLink>
            ))}
          </div>

          <div>
            <select
              aria-label="Mobile category selector"
              defaultValue=""
              onChange={(e) => {
                const slug = e.target.value;
                if (slug) {
                  navigate(`/materials?category=${slug}`);
                  setMenuOpen(false);
                }
              }}
              className="corp-field text-xs font-semibold"
            >
              <option value="" disabled>
                {lang === 'hi'
                  ? 'सीधे मटेरियल श्रेणी चुनें (सभी 9)...'
                  : 'Select Material Category Directly (All 9)...'}
              </option>
              {CATEGORIES.map((c) => (
                <option key={c.slug} value={c.slug}>
                  {t(c.name)} — HSN {c.hsnCode}
                </option>
              ))}
            </select>
          </div>

          <button
            type="button"
            onClick={() => {
              setMenuOpen(false);
              openEnquiry();
            }}
            className="w-full h-10 rounded-md bg-brand-red text-white font-semibold text-xs flex items-center justify-center gap-2 cursor-pointer"
          >
            <MessageSquare className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{lang === 'hi' ? 'व्यापारिक पूछताछ फॉर्म खोलें' : 'Open Business Enquiry Desk'}</span>
          </button>
        </nav>
      )}
    </header>
  );
}
