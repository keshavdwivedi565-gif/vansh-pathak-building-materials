import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { BUSINESS_INFO } from '../data/businessData';

const PAGE_TITLES: Record<string, string> = {
  '/': `${BUSINESS_INFO.name} — Authorized Wonder & UltraTech Cement Dealer, Transport & Grains Agency | Sahaswan`,
  '/materials': `Building Materials Catalog (9 Categories • 21 Items) | ${BUSINESS_INFO.name}`,
  '/cement-dealership': `Authorized Wonder Cement & UltraTech Cement Dealer | ${BUSINESS_INFO.name}`,
  '/transport': `Material Transport Services | ${BUSINESS_INFO.name}`,
  '/grains-trading': `Grains Trading Agency | ${BUSINESS_INFO.name}`,
  '/estimator': `Construction Material Quantity Estimator | ${BUSINESS_INFO.name}`,
  '/about': `About Firm — Proprietor ${BUSINESS_INFO.proprietor} (GSTIN ${BUSINESS_INFO.gstin}) | ${BUSINESS_INFO.name}`,
  '/contact': `Contact & Location (${BUSINESS_INFO.plusCode} Padariya, Antar, UP 243638) | ${BUSINESS_INFO.name}`,
};

export function RouteMetaManager() {
  const { pathname, search } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
    document.title =
      PAGE_TITLES[pathname] ?? `${BUSINESS_INFO.name} — Sahaswan, Budaun, Uttar Pradesh`;
  }, [pathname, search]);

  return null;
}
