import { NavLink } from 'react-router-dom';
import { Home, Package, Calculator, ClipboardList, MessageSquare } from 'lucide-react';
import { useParchi } from '../context/ParchiContext';
import { useLanguage } from '../context/LanguageContext';
import { BUSINESS_INFO, buildWhatsAppUrl } from '../data/businessData';

export function MobileBottomNav() {
  const { totalItemsCount, openDrawer } = useParchi();
  const { lang } = useLanguage();

  const tabClass = ({ isActive }: { isActive: boolean }) =>
    `flex flex-col items-center justify-center gap-0.5 min-h-[52px] text-[11px] transition-colors ${
      isActive ? 'text-brand-red font-semibold' : 'text-ink-secondary hover:text-ink font-medium'
    }`;

  return (
    <nav
      aria-label="Mobile quick navigation"
      className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-line-subtle shadow-sheet safe-bottom"
    >
      <div className="grid grid-cols-5 items-center px-1">
        <NavLink to="/" end className={tabClass}>
          <Home className="w-4 h-4" aria-hidden="true" />
          <span>{lang === 'hi' ? 'होम' : 'Home'}</span>
        </NavLink>

        <NavLink to="/materials" className={tabClass}>
          <Package className="w-4 h-4" aria-hidden="true" />
          <span>{lang === 'hi' ? 'मटेरियल' : 'Catalog'}</span>
        </NavLink>

        <NavLink to="/estimator" className={tabClass}>
          <Calculator className="w-4 h-4" aria-hidden="true" />
          <span>{lang === 'hi' ? 'एस्टिमेटर' : 'Estimator'}</span>
        </NavLink>

        <button
          type="button"
          onClick={openDrawer}
          className="relative flex flex-col items-center justify-center gap-0.5 min-h-[52px] text-[11px] font-medium text-ink-secondary hover:text-ink cursor-pointer"
        >
          <span className="relative inline-flex">
            <ClipboardList className="w-4 h-4" aria-hidden="true" />
            {totalItemsCount > 0 && (
              <span className="absolute -top-1.5 -right-2.5 min-w-[16px] h-4 px-1 rounded-full bg-brand-red text-white font-mono text-[10px] font-bold flex items-center justify-center tabular-nums">
                {totalItemsCount}
              </span>
            )}
          </span>
          <span>{lang === 'hi' ? 'पर्ची' : 'Slip'}</span>
        </button>

        <a
          href={buildWhatsAppUrl(
            `Namaste ${BUSINESS_INFO.proprietor} ji (${BUSINESS_INFO.name}), I would like to enquire.`
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center gap-0.5 min-h-[52px] text-[11px] font-semibold text-brand-red"
        >
          <MessageSquare className="w-4 h-4" aria-hidden="true" />
          <span>WhatsApp</span>
        </a>
      </div>
    </nav>
  );
}
