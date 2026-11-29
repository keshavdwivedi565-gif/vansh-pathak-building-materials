import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { LanguageProvider } from './context/LanguageContext';
import { ParchiProvider } from './context/ParchiContext';
import { RouteMetaManager } from './components/RouteMetaManager';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { ParchiDrawer } from './components/ParchiDrawer';
import { EnquiryDrawer } from './components/StructuredEnquiryForm';
import { MobileBottomNav } from './components/MobileBottomNav';
import { HomePage } from './pages/HomePage';
import { MaterialsPage } from './pages/MaterialsPage';
import { CementDealershipPage } from './pages/CementDealershipPage';
import { TransportPage } from './pages/TransportPage';
import { GrainsTradingPage } from './pages/GrainsTradingPage';
import { EstimatorPage } from './pages/EstimatorPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { NotFoundPage } from './pages/NotFoundPage';

function AnimatedRoutes() {
  const location = useLocation();
  return (
    <div key={location.pathname} className="animate-view-enter">
      <Routes location={location}>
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
    </div>
  );
}

export function App() {
  return (
    <BrowserRouter>
      <LanguageProvider>
        <ParchiProvider>
          <RouteMetaManager />
          <div className="min-h-screen flex flex-col bg-canvas text-ink pb-16 md:pb-0">
            <a
              href="#main-content"
              className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-md focus:bg-brand-red focus:text-white focus:font-semibold"
            >
              Skip to main content
            </a>
            <Header />
            <main id="main-content" className="flex-1">
              <AnimatedRoutes />
            </main>
            <Footer />
            <MobileBottomNav />
            <ParchiDrawer />
            <EnquiryDrawer />
          </div>
        </ParchiProvider>
      </LanguageProvider>
    </BrowserRouter>
  );
}
