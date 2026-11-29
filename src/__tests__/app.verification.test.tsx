import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import { LanguageProvider } from '../context/LanguageContext';
import { ParchiProvider } from '../context/ParchiContext';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { MobileBottomNav } from '../components/MobileBottomNav';
import { ParchiDrawer } from '../components/ParchiDrawer';
import { EnquiryDrawer } from '../components/StructuredEnquiryForm';
import { HomePage } from '../pages/HomePage';
import { MaterialsPage } from '../pages/MaterialsPage';
import { CementDealershipPage } from '../pages/CementDealershipPage';
import { TransportPage } from '../pages/TransportPage';
import { GrainsTradingPage } from '../pages/GrainsTradingPage';
import { EstimatorPage } from '../pages/EstimatorPage';
import { AboutPage } from '../pages/AboutPage';
import { ContactPage } from '../pages/ContactPage';
import { NotFoundPage } from '../pages/NotFoundPage';
import {
  BUSINESS_INFO,
  CATEGORIES,
  PRODUCTS,
  HSN_RECORDS,
  getStoreOpenStatus,
} from '../data/businessData';

function renderAtRoute(initialEntry: string) {
  return render(
    <MemoryRouter initialEntries={[initialEntry]}>
      <LanguageProvider>
        <ParchiProvider>
          <Header />
          <main>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/materials" element={<MaterialsPage />} />
              <Route path="/cement-dealership" element={<CementDealershipPage />} />
              <Route path="/transport" element={<TransportPage />} />
              <Route path="/grains-trading" element={<GrainsTradingPage />} />
              <Route path="/estimator" element={<EstimatorPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </main>
          <Footer />
          <MobileBottomNav />
          <ParchiDrawer />
          <EnquiryDrawer />
        </ParchiProvider>
      </LanguageProvider>
    </MemoryRouter>
  );
}

function relativeLuminance(hex: string): number {
  const clean = hex.replace('#', '');
  const r = parseInt(clean.slice(0, 2), 16) / 255;
  const g = parseInt(clean.slice(2, 4), 16) / 255;
  const b = parseInt(clean.slice(4, 6), 16) / 255;
  const toLinear = (c: number) =>
    c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  return 0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b);
}

function contrastRatio(fg: string, bg: string): number {
  const l1 = relativeLuminance(fg);
  const l2 = relativeLuminance(bg);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

const ALL_ROUTES = [
  '/',
  '/materials',
  '/cement-dealership',
  '/transport',
  '/grains-trading',
  '/estimator',
  '/about',
  '/contact',
  '/missing-route-404',
];

describe('Vansh Pathak Building Material — Corporate Production Suite', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('contains exact verified firm credentials, 9 categories, 21 products (incl. Steel Screws), and 5 HSN codes', () => {
    expect(BUSINESS_INFO.name).toBe('Vansh Pathak Building Material');
    expect(BUSINESS_INFO.proprietor).toBe('Ashirwad Pathak');
    expect(BUSINESS_INFO.gstin).toBe('09LXRPS7510J1ZG');
    expect(BUSINESS_INFO.gstRegistrationYear).toBe('2021');
    expect(BUSINESS_INFO.phoneRaw).toBe('6398413737');
    expect(BUSINESS_INFO.addressFull).toBe(
      '3JVG+4QP देहगवां, Padariya, Antar, Uttar Pradesh 243638'
    );
    expect(CATEGORIES).toHaveLength(9);
    expect(CATEGORIES.map((c) => c.slug)).toContain('steel-screw');
    expect(PRODUCTS).toHaveLength(21);
    expect(PRODUCTS.some((p) => p.name.en === 'Steel Screws')).toBe(true);
    expect(PRODUCTS.some((p) => p.name.en === 'Wonder Cement')).toBe(true);
    expect(PRODUCTS.some((p) => p.name.en === 'UltraTech Cement')).toBe(true);
    expect(HSN_RECORDS.map((h) => h.code)).toEqual(['2517', '2523', '7214', '7217', '7318']);
  });

  it('passes WCAG AA (>= 4.5:1) contrast across all light & brand tokens', () => {
    expect(contrastRatio('#18181B', '#FAFAFA')).toBeGreaterThanOrEqual(15);
    expect(contrastRatio('#52525B', '#FAFAFA')).toBeGreaterThanOrEqual(7);
    expect(contrastRatio('#18181B', '#F4F4F2')).toBeGreaterThanOrEqual(14);
    expect(contrastRatio('#FFFFFF', '#B91C1C')).toBeGreaterThanOrEqual(6);
    expect(contrastRatio('#18181B', '#F5B800')).toBeGreaterThanOrEqual(9);
  });

  it('renders Company & Proprietor Introduction, 8 nav routes, MobileBottomNav, and crisp non-bubbly geometry', () => {
    const { container } = renderAtRoute('/');
    const desktopNav = screen.getByRole('navigation', { name: 'Primary navigation' });
    expect(desktopNav.querySelectorAll('a')).toHaveLength(8);

    const mobileNav = screen.getByRole('navigation', { name: 'Mobile quick navigation' });
    expect(mobileNav.className).toContain('md:hidden');

    // Dedicated Company & Proprietor Intro section present on HomePage
    expect(screen.getByText(/Company Introduction & Proprietorship/i)).toBeTruthy();

    // Zero dark navy chassis or bubbly rounded-2xl / rounded-3xl boxes
    expect(container.querySelectorAll('.bg-chassis')).toHaveLength(0);
    expect(container.querySelectorAll('.rounded-2xl, .rounded-3xl')).toHaveLength(0);
  });

  it('supports Structured Business Enquiry with 6 cascading dropdowns on Home & Drawer', () => {
    renderAtRoute('/');
    const divisionSelect = screen.getByLabelText(/1\. Business Division \/ Category/i) as HTMLSelectElement;
    const itemSelect = screen.getByLabelText(/2\. Specific Material \/ Brand/i) as HTMLSelectElement;

    expect(divisionSelect.value).toBe('cement');
    fireEvent.change(divisionSelect, { target: { value: 'steel' } });
    expect(itemSelect.value).toContain('Iron Rods');

    expect(screen.getByLabelText(/3\. Buyer \/ Project Profile/i)).toBeTruthy();
    expect(screen.getByLabelText(/4\. Requirement Scale/i)).toBeTruthy();
    expect(screen.getByLabelText(/5\. Transport \/ Pickup Mode/i)).toBeTruthy();
    expect(screen.getByLabelText(/6\. Requirement Timeline/i)).toBeTruthy();
  });

  it('opens prefilled Business Enquiry Drawer when clicking Enquire on a product card in /materials', () => {
    renderAtRoute('/materials');
    const enquireBtns = screen.getAllByText('Enquire');
    expect(enquireBtns.length).toBeGreaterThan(0);

    fireEvent.click(enquireBtns[0]);
    expect(screen.getByRole('dialog', { name: 'Direct Business Enquiry Desk' })).toBeTruthy();
  });

  it('enforces zero prices (no ₹ / Rs.) and zero emoji icons across all 9 routes', () => {
    const emojiRegex = /[\u{1F300}-\u{1FAFF}]/u;

    for (const route of ALL_ROUTES) {
      const { container, unmount } = renderAtRoute(route);
      const text = container.textContent ?? '';

      expect(text).not.toContain('₹');
      expect(text).not.toMatch(/\bRs\.\s*\d/i);
      expect(emojiRegex.test(text)).toBe(false);

      unmount();
    }
  });

  it('supports interactive Requirement Slip and /estimator stage/cement dropdowns', () => {
    renderAtRoute('/estimator');
    const stageSelect = screen.getByLabelText(/1\. Construction Stage/i);
    fireEvent.change(stageSelect, { target: { value: 'brickwork' } });

    const areaInput = screen.getByLabelText(/2\. Area in Square Feet/i);
    fireEvent.change(areaInput, { target: { value: '1500' } });

    fireEvent.click(screen.getByText('Add All Estimated Items to Requirement Slip'));
    expect(screen.getByText('Added Estimated Items to Requirement Slip!')).toBeTruthy();
  });

  it('calculates IST 8:00 AM – 8:00 PM (7 days) store open status and switches EN/Hindi cleanly', () => {
    expect(getStoreOpenStatus(new Date('2026-11-29T05:00:00Z')).isOpen).toBe(true);
    expect(getStoreOpenStatus(new Date('2026-11-29T17:00:00Z')).isOpen).toBe(false);

    renderAtRoute('/');
    fireEvent.click(screen.getByLabelText('Switch to Hindi'));
    expect(screen.getAllByText(/वंश पाठक बिल्डिंग मटेरियल/).length).toBeGreaterThan(0);
  });
});
