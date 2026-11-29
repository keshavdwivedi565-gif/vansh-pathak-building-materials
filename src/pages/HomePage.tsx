import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Phone,
  ShieldCheck,
  MapPin,
  Clock,
  ExternalLink,
  Truck,
  Wheat,
  MessageSquare,
  Layers,
  Calculator,
  Plus,
  Check,
  ClipboardList,
  Home as HomeIcon,
  HardHat,
} from 'lucide-react';
import {
  BUSINESS_INFO,
  CATEGORIES,
  PRODUCTS,
  buildWhatsAppUrl,
  getStoreOpenStatus,
} from '../data/businessData';
import { MEDIA_ASSETS } from '../data/mediaAssets';
import { useLanguage } from '../context/LanguageContext';
import { useParchi } from '../context/ParchiContext';

const HERO_CHAPTERS = [
  {
    id: 'cement',
    num: '01',
    cardTitleEn: 'Cement Dealership',
    cardTitleHi: 'सीमेंट डीलरशिप',
    cardSubEn: 'Wonder & UltraTech Cement',
    cardSubHi: 'वंडर व अल्ट्राटेक सीमेंट',
    icon: ShieldCheck,
    titleEn: 'Authenticated Dealers of Wonder Cement & UltraTech Cement.',
    titleHi: 'वंडर सीमेंट एवं अल्ट्राटेक सीमेंट के प्रमाणित व विश्वसनीय डीलर।',
    descEn:
      'Vansh Pathak Building Material supplies genuine Wonder Cement, UltraTech Cement, Calcium Aluminate, Portland, and Slag Cement alongside 9 complete building material categories.',
    descHi:
      'वंश पाठक बिल्डिंग मटेरियल से वंडर सीमेंट, अल्ट्राटेक सीमेंट, पोर्टलैंड, स्लैग व कैल्शियम एल्युमिनेट सीमेंट सहित संपूर्ण निर्माण सामग्री प्राप्त करें।',
    image: MEDIA_ASSETS.heroHome,
    captionEn: 'Authorized Wonder Cement & UltraTech Cement Dealer • Sahaswan',
    captionHi: 'प्रमाणित वंडर एवं अल्ट्राटेक सीमेंट डीलर • सहसवान',
    primaryTo: '/cement-dealership',
    primaryEn: 'Explore Cement Dealership',
    primaryHi: 'सीमेंट डीलरशिप देखें',
    secondaryTo: '/materials',
    secondaryEn: 'Browse 21 Products',
    secondaryHi: 'सभी 21 उत्पाद देखें',
  },
  {
    id: 'materials',
    num: '02',
    cardTitleEn: '9 Material Categories',
    cardTitleHi: '9 मटेरियल श्रेणियाँ',
    cardSubEn: 'Steel, Stone, Wires & Screws',
    cardSubHi: 'सरिया, गिट्टी, तार व स्क्रू',
    icon: Layers,
    titleEn: 'Steel Bars, Wires, Stone Aggregates & Hardware Under One Roof.',
    titleHi: 'राउंड बार, तार, क्रश्ड स्टोन, पेबल्स एवं बोल्ट-स्क्रू एक ही स्थान पर।',
    descEn:
      'Complete range covering Round Bars, Galvanized Iron Wire, Stainless Steel Wire, Crushed Stone, Pebbles, Metal Bolts, Iron Screws, and Steel Screws.',
    descHi:
      'हॉट रोल्ड बार्स, स्टील एंगल, आयरन रॉड्स (सरिया), जीआई व स्टेनलेस वायर, क्रश्ड स्टोन, पेबल्स, नट-बोल्ट तथा आयरन व स्टील स्क्रू।',
    image: MEDIA_ASSETS.heroStructural,
    captionEn: '9 Verified Categories • 21 Products • GSTIN 09LXRPS7510J1ZG',
    captionHi: '9 श्रेणियाँ • 21 उत्पाद • GSTIN 09LXRPS7510J1ZG',
    primaryTo: '/materials',
    primaryEn: 'Open Material Catalog',
    primaryHi: 'मटेरियल कैटलॉग खोलें',
    secondaryTo: '/estimator',
    secondaryEn: 'Quantity Estimator',
    secondaryHi: 'क्वांटिटी एस्टिमेटर',
  },
  {
    id: 'divisions',
    num: '03',
    cardTitleEn: 'Transport & Grains',
    cardTitleHi: 'ट्रांसपोर्ट व अनाज',
    cardSubEn: 'Logistics & Grains Agency',
    cardSubHi: 'ढुलाई व अनाज ट्रेडिंग',
    icon: Truck,
    titleEn: 'Material Transport Services & Grains Trading Agency.',
    titleHi: 'मटेरियल ट्रांसपोर्ट सेवाएँ एवं अनाज ट्रेडिंग एजेंसी।',
    descEn:
      'Led by Proprietor Ashirwad Pathak — providing dedicated building material transport services and operating an agricultural grains trading agency.',
    descHi:
      'प्रोप्राइटर आशीर्वाद पाठक के संचालन में मटेरियल ट्रांसपोर्ट सेवाएँ तथा कृषि अनाज खरीद-बिक्री एवं व्यापार एजेंसी।',
    image: MEDIA_ASSETS.transportLogistics,
    captionEn: 'Opens 8:00 AM – Closes 8:00 PM • Open All 7 Days',
    captionHi: 'सुबह 8:00 बजे से रात 8:00 बजे तक • सातों दिन खुला',
    primaryTo: '/transport',
    primaryEn: 'Transport Services',
    primaryHi: 'ट्रांसपोर्ट सेवाएँ',
    secondaryTo: '/grains-trading',
    secondaryEn: 'Grains Agency',
    secondaryHi: 'अनाज एजेंसी',
  },
];

const BUYER_PROFILES = [
  {
    id: 'homeowner',
    labelEn: 'Home Builder',
    labelHi: 'घर निर्माता',
    icon: HomeIcon,
    headingEn: 'Building Your Family Home? Start With Genuine Core Materials.',
    headingHi: 'अपना घर बना रहे हैं? प्रमाणित बुनियादी सामग्री एक साथ चुनें।',
    descEn:
      'Add Wonder or UltraTech Cement, Iron Rods (Sariya), Crushed Stone (Gitti), and Iron Wire directly to your zero-price Requirement Slip — or estimate quantities by area.',
    descHi:
      'वंडर या अल्ट्राटेक सीमेंट, आयरन रॉड्स (सरिया), क्रश्ड स्टोन (गिट्टी) और बाइंडिंग तार सीधे अपनी मटेरियल पर्ची में जोड़ें।',
    productIds: ['wonder-cement', 'ultratech-cement', 'iron-rods', 'crushed-stone-item'],
    ctaTo: '/estimator',
    ctaEn: 'Calculate Home Material Quantities',
    ctaHi: 'घर निर्माण सामग्री का अनुमान लगाएँ',
  },
  {
    id: 'contractor',
    labelEn: 'Contractor & Fabrication',
    labelHi: 'ठेकेदार व फैब्रिकेशन',
    icon: HardHat,
    headingEn: 'Structural Steel, Wires & Fasteners Ready for Site Execution.',
    headingHi: 'साइट और फैब्रिकेशन कार्यों हेतु स्टील, तार और फास्टनर्स।',
    descEn:
      'Build multi-item requirement lists across Hot Rolled Bars, Steel Angle Bars, GI Stay Wire, Iron/Steel Bolts, Iron Nuts, and Steel Screws.',
    descHi:
      'हॉट रोल्ड बार्स, स्टील एंगल बार, जीआई स्टे वायर, बोल्ट-नट और स्टील स्क्रू की सूची तैयार कर सीधे व्हाट्सएप पर भेजें।',
    productIds: [
      'hot-rolled-bars',
      'hot-rolled-steel-angle-bar',
      'steel-bolt',
      'steel-screws-item',
    ],
    ctaTo: '/materials',
    ctaEn: 'View All 9 Categories',
    ctaHi: 'सभी 9 श्रेणियाँ देखें',
  },
  {
    id: 'transport-grain',
    labelEn: 'Transport & Grains Desk',
    labelHi: 'ट्रांसपोर्ट व अनाज',
    icon: Wheat,
    headingEn: 'Coordinated Material Transport & Regional Grains Trading.',
    headingHi: 'मटेरियल ट्रांसपोर्ट सेवाएँ एवं कृषि अनाज ट्रेडिंग एजेंसी।',
    descEn:
      'Connect directly with Proprietor Ashirwad Pathak for bulk aggregate / material transport (including dumper unloading support) or agricultural grain trading.',
    descHi:
      'निर्माण सामग्री ट्रांसपोर्ट (डंपर अनलोडिंग सुविधा सहित) और कृषि अनाज व्यापार के लिए सीधे संपर्क करें।',
    productIds: ['portland-cement', 'slag-cement', 'pebbles-item', 'galvanized-iron-wire-item'],
    ctaTo: '/transport',
    ctaEn: 'Explore Transport Division',
    ctaHi: 'ट्रांसपोर्ट विभाग देखें',
  },
];

const PRODUCT_FAMILIES = [
  {
    to: '/materials?category=cement',
    image: MEDIA_ASSETS.cementSupply,
    meta: 'HSN 2523 • 5 Items',
    titleEn: 'Cement Range',
    titleHi: 'सीमेंट श्रृंखला',
    descEn: 'Wonder Cement, UltraTech Cement, Calcium Aluminate, Portland & Slag Cement.',
    descHi: 'वंडर सीमेंट, अल्ट्राटेक सीमेंट, कैल्शियम एल्युमिनेट, पोर्टलैंड व स्लैग सीमेंट।',
  },
  {
    to: '/materials?category=round-bars',
    image: MEDIA_ASSETS.steelBarsAngles,
    meta: 'HSN 7214 • 3 Items',
    titleEn: 'Round Bars & Angles',
    titleHi: 'राउंड बार्स एवं सरिया',
    descEn: 'Hot Rolled Bars, Hot Rolled Steel Angle Bar, and Iron Rods.',
    descHi: 'हॉट रोल्ड बार्स, हॉट रोल्ड स्टील एंगल बार एवं आयरन रॉड्स (सरिया)।',
  },
  {
    to: '/materials?category=crushed-stone',
    image: MEDIA_ASSETS.stoneAggregates,
    meta: 'HSN 2517 • 3 Items',
    titleEn: 'Crushed Stone & Pebbles',
    titleHi: 'क्रश्ड स्टोन एवं पेबल्स',
    descEn: 'Crushed Stone (Gitti), Pebbles, and Pebble Stone.',
    descHi: 'क्रश्ड स्टोन (गिट्टी), पेबल्स और पेबल स्टोन।',
  },
  {
    to: '/materials?category=galvanized-iron-wire',
    image: MEDIA_ASSETS.wiresFasteners,
    meta: 'HSN 7217 & 7318 • 10 Items',
    titleEn: 'Wires, Bolts & Screws',
    titleHi: 'तार, बोल्ट एवं स्क्रू',
    descEn: 'GI & SS Wires, GI Stay Wire, Iron/Steel Bolts, Iron Nuts, Iron & Steel Screws.',
    descHi: 'जीआई व एसएस तार, स्टे वायर, आयरन/स्टील बोल्ट, नट तथा आयरन व स्टील स्क्रू।',
  },
];

export function HomePage() {
  const { lang, t } = useLanguage();
  const { items: slipItems, addItem, openDrawer } = useParchi();
  const [chapterIdx, setChapterIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [buyerIdx, setBuyerIdx] = useState(0);
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setChapterIdx((prev) => (prev + 1) % HERO_CHAPTERS.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [paused]);

  const openStatus = getStoreOpenStatus();
  const chapter = HERO_CHAPTERS[chapterIdx];
  const activeBuyer = BUYER_PROFILES[buyerIdx];
  const recommendedProducts = activeBuyer.productIds
    .map((id) => PRODUCTS.find((p) => p.id === id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const handleQuickAdd = (product: (typeof PRODUCTS)[number]) => {
    addItem({
      id: product.id,
      name: product.name,
      hsnCode: product.hsnCode,
      unit: product.defaultUnit,
      allowedUnits: product.allowedUnits,
      quantity: 1,
    });
    setRecentlyAddedId(product.id);
    window.setTimeout(() => {
      setRecentlyAddedId((curr) => (curr === product.id ? null : curr));
    }, 1400);
  };

  return (
    <div className="bg-canvas">
      {/* 1. CORPORATE HERO WITH POLISHED 3-PILLAR INTERACTIVE CARDS */}
      <section
        className="bg-surface border-b border-line-subtle"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-7 pb-10 lg:py-14 space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-muted border border-line-subtle text-xs font-semibold text-ink">
                <span
                  className={`w-2 h-2 rounded-full ${
                    openStatus.isOpen ? 'bg-emerald-500' : 'bg-amber-500'
                  }`}
                  aria-hidden="true"
                />
                <span>{lang === 'hi' ? openStatus.labelHi : openStatus.labelEn}</span>
              </div>

              <h1 className="font-display font-bold text-3xl sm:text-4xl lg:text-[2.75rem] text-ink leading-[1.15]">
                {lang === 'hi' ? chapter.titleHi : chapter.titleEn}
              </h1>

              <p className="text-base sm:text-lg text-ink-secondary leading-relaxed max-w-xl">
                {lang === 'hi' ? chapter.descHi : chapter.descEn}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  to={chapter.primaryTo}
                  className="h-12 px-6 rounded-xl bg-brand-red hover:bg-brand-redHover text-white font-semibold text-sm sm:text-base inline-flex items-center gap-2 transition-colors"
                >
                  <span>{lang === 'hi' ? chapter.primaryHi : chapter.primaryEn}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>

                <Link
                  to={chapter.secondaryTo}
                  className="h-12 px-6 rounded-xl border border-line-strong hover:bg-muted bg-surface text-ink font-semibold text-sm sm:text-base inline-flex items-center transition-colors"
                >
                  <span>{lang === 'hi' ? chapter.secondaryHi : chapter.secondaryEn}</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative rounded-2xl overflow-hidden border border-line-subtle bg-muted aspect-[4/3] sm:aspect-[16/10] shadow-card">
                <img
                  src={chapter.image}
                  alt={chapter.captionEn}
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-3 left-3 right-3 sm:right-auto bg-white/95 backdrop-blur-md px-3.5 py-2 rounded-xl border border-line-subtle flex items-center gap-2 shadow-sm">
                  <ShieldCheck className="w-4 h-4 text-brand-red shrink-0" aria-hidden="true" />
                  <span className="text-xs font-semibold text-ink truncate">
                    {lang === 'hi' ? chapter.captionHi : chapter.captionEn}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* 3 Interactive Pillar Cards (Replaces Plain Text Tabs) */}
          <div
            className="grid grid-cols-1 sm:grid-cols-3 gap-3.5"
            role="tablist"
            aria-label="Business pillars"
          >
            {HERO_CHAPTERS.map((item, idx) => {
              const Icon = item.icon;
              const active = chapterIdx === idx;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setChapterIdx(idx)}
                  className={`p-4 rounded-xl border text-left transition-all flex items-start gap-3.5 cursor-pointer ${
                    active
                      ? 'bg-red-50/70 border-brand-red shadow-sm'
                      : 'bg-canvas hover:bg-muted border-line-subtle'
                  }`}
                >
                  <div
                    className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${
                      active
                        ? 'bg-brand-red text-white'
                        : 'bg-surface border border-line-subtle text-ink-secondary'
                    }`}
                  >
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`font-mono text-[11px] font-bold tabular-nums ${
                          active ? 'text-brand-red' : 'text-ink-tertiary'
                        }`}
                      >
                        {item.num}
                      </span>
                      {active && (
                        <span className="w-2 h-2 rounded-full bg-brand-red" aria-hidden="true" />
                      )}
                    </div>
                    <div className="font-display font-bold text-sm sm:text-[15px] text-ink truncate mt-0.5">
                      {lang === 'hi' ? item.cardTitleHi : item.cardTitleEn}
                    </div>
                    <div className="text-xs text-ink-secondary truncate mt-0.5">
                      {lang === 'hi' ? item.cardSubHi : item.cardSubEn}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Verified Statutory Facts Strip */}
        <div className="border-t border-line-subtle bg-muted">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 grid grid-cols-2 lg:grid-cols-4 gap-6">
            <div>
              <div className="text-xs text-ink-secondary">
                {lang === 'hi' ? 'प्रमाणित डीलरशिप' : 'Authorized Dealership'}
              </div>
              <div className="font-display font-bold text-sm sm:text-base text-ink mt-0.5">
                Wonder & UltraTech Cement
              </div>
            </div>
            <div>
              <div className="text-xs text-ink-secondary">
                {lang === 'hi' ? 'प्रोप्राइटर' : 'Proprietor'}
              </div>
              <div className="font-display font-bold text-sm sm:text-base text-ink mt-0.5">
                {BUSINESS_INFO.proprietor}
              </div>
            </div>
            <div>
              <div className="text-xs text-ink-secondary">
                {lang === 'hi' ? 'फर्म स्वरूप' : 'Business Profile'}
              </div>
              <div className="font-display font-bold text-sm sm:text-base text-ink mt-0.5">
                {BUSINESS_INFO.legalStatus} • {BUSINESS_INFO.natureOfBusiness} (
                {BUSINESS_INFO.yearsExperience})
              </div>
            </div>
            <div>
              <div className="text-xs text-ink-secondary">
                {lang === 'hi' ? 'पंजीकृत जीएसटी (2021)' : 'GSTIN (Reg. 2021)'}
              </div>
              <div className="font-mono font-bold text-sm sm:text-base text-brand-red mt-0.5 tabular-nums">
                {BUSINESS_INFO.gstin}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. INTERACTIVE PROJECT / BUYER QUICK-BUILDER + REQUIREMENT SLIP */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 sm:pt-20">
        <div className="ui-card p-6 sm:p-8 lg:p-10 space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-line-subtle pb-5">
            <div className="space-y-1">
              <span className="text-xs font-semibold uppercase tracking-wider text-brand-red">
                {lang === 'hi'
                  ? 'इंटरैक्टिव मटेरियल प्लानर'
                  : 'Interactive Project Material Planner'}
              </span>
              <h2 className="font-display font-bold text-xl sm:text-2xl text-ink">
                {lang === 'hi'
                  ? 'अपनी आवश्यकता अनुसार तुरंत मटेरियल पर्ची बनाएँ'
                  : 'Select Your Requirement & Build a Zero-Price Slip'}
              </h2>
            </div>

            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Select buyer profile">
              {BUYER_PROFILES.map((bp, idx) => {
                const Icon = bp.icon;
                const active = buyerIdx === idx;
                return (
                  <button
                    key={bp.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setBuyerIdx(idx)}
                    className={`h-10 px-4 rounded-xl text-xs sm:text-sm inline-flex items-center gap-2 transition-colors cursor-pointer ${
                      active
                        ? 'bg-brand-red text-white font-semibold'
                        : 'bg-muted hover:bg-zinc-200/70 text-ink font-medium'
                    }`}
                  >
                    <Icon className="w-4 h-4" aria-hidden="true" />
                    <span>{lang === 'hi' ? bp.labelHi : bp.labelEn}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-5 space-y-4">
              <h3 className="font-display font-bold text-lg sm:text-xl text-ink leading-snug">
                {lang === 'hi' ? activeBuyer.headingHi : activeBuyer.headingEn}
              </h3>
              <p className="text-sm text-ink-secondary leading-relaxed">
                {lang === 'hi' ? activeBuyer.descHi : activeBuyer.descEn}
              </p>
              <div className="flex flex-wrap gap-2.5 pt-1">
                <Link
                  to={activeBuyer.ctaTo}
                  className="h-10 px-4 rounded-xl bg-brand-yellow hover:bg-brand-yellowDeep text-ink font-semibold text-xs sm:text-sm inline-flex items-center gap-2 transition-colors"
                >
                  <Calculator className="w-4 h-4" aria-hidden="true" />
                  <span>{lang === 'hi' ? activeBuyer.ctaHi : activeBuyer.ctaEn}</span>
                </Link>
                <button
                  type="button"
                  onClick={openDrawer}
                  className="h-10 px-4 rounded-xl border border-line-strong hover:bg-muted bg-surface text-ink font-semibold text-xs sm:text-sm inline-flex items-center gap-2 cursor-pointer"
                >
                  <ClipboardList className="w-4 h-4 text-brand-red" aria-hidden="true" />
                  <span>
                    {lang === 'hi' ? 'पर्ची खोलें' : 'Open Slip'}{' '}
                    {slipItems.length > 0 ? `(${slipItems.length})` : ''}
                  </span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {recommendedProducts.map((prod) => {
                const inSlip = slipItems.find((i) => i.id === prod.id);
                const justAdded = recentlyAddedId === prod.id;
                return (
                  <div
                    key={prod.id}
                    className="p-4 rounded-xl border border-line-subtle bg-canvas flex flex-col justify-between gap-3"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-ink-tertiary">
                        <span>HSN {prod.hsnCode}</span>
                        {inSlip && (
                          <span className="text-brand-red font-semibold">
                            In Slip: {inSlip.quantity} {inSlip.unit}
                          </span>
                        )}
                      </div>
                      <div className="font-display font-bold text-sm sm:text-base text-ink mt-0.5">
                        {t(prod.name)}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleQuickAdd(prod)}
                      className={`h-9 px-3 rounded-lg text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                        justAdded
                          ? 'bg-emerald-600 text-white'
                          : 'bg-surface hover:bg-red-50 border border-line-strong hover:border-brand-red text-ink hover:text-brand-red'
                      }`}
                    >
                      {justAdded ? (
                        <>
                          <Check className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>{lang === 'hi' ? 'पर्ची में जुड़ा' : 'Added to Slip'}</span>
                        </>
                      ) : (
                        <>
                          <Plus className="w-3.5 h-3.5 text-brand-red" aria-hidden="true" />
                          <span>{lang === 'hi' ? 'पर्ची में जोड़ें' : 'Add to Slip'}</span>
                        </>
                      )}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 3. PRODUCT FAMILIES (4 Unique Photos) + ALL 9 VERIFIED CATEGORIES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 space-y-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1.5 max-w-xl">
            <span className="text-xs font-semibold uppercase tracking-wider text-brand-red">
              {lang === 'hi' ? '9 श्रेणियाँ • 21 उत्पाद' : '9 Categories • 21 Products'}
            </span>
            <h2 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl text-ink">
              {lang === 'hi'
                ? 'निर्माण सामग्री एवं हार्डवेयर उत्पाद'
                : 'Building Materials & Hardware Range'}
            </h2>
          </div>

          <Link
            to="/materials"
            className="text-sm font-semibold text-brand-red hover:text-brand-redHover inline-flex items-center gap-1.5 self-start sm:self-auto"
          >
            <span>{lang === 'hi' ? 'संपूर्ण कैटलॉग खोलें' : 'View Full Catalog'}</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {PRODUCT_FAMILIES.map((fam) => (
            <Link
              key={fam.titleEn}
              to={fam.to}
              className="group ui-card ui-card-interactive overflow-hidden flex flex-col"
            >
              <div className="aspect-[16/10] overflow-hidden bg-muted">
                <img
                  src={fam.image}
                  alt={fam.titleEn}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                <div className="space-y-1.5">
                  <span className="font-mono text-[11px] text-ink-tertiary tabular-nums">
                    {fam.meta}
                  </span>
                  <h3 className="font-display font-bold text-lg text-ink group-hover:text-brand-red transition-colors">
                    {lang === 'hi' ? fam.titleHi : fam.titleEn}
                  </h3>
                  <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed">
                    {lang === 'hi' ? fam.descHi : fam.descEn}
                  </p>
                </div>
                <span className="text-xs font-semibold text-ink inline-flex items-center gap-1 pt-1">
                  <span>{lang === 'hi' ? 'देखें' : 'Explore'}</span>
                  <ArrowRight
                    className="w-3.5 h-3.5 text-brand-red group-hover:translate-x-0.5 transition-transform"
                    aria-hidden="true"
                  />
                </span>
              </div>
            </Link>
          ))}
        </div>

        <div className="space-y-3">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-ink-secondary">
            {lang === 'hi'
              ? 'सभी 9 श्रेणियाँ (सीधा फ़िल्टर करें)'
              : 'Browse Directly by Category (All 9)'}
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-t border-l border-line-subtle rounded-xl overflow-hidden bg-surface">
            {CATEGORIES.map((cat) => {
              const count = PRODUCTS.filter((p) => p.categorySlug === cat.slug).length;
              return (
                <Link
                  key={cat.slug}
                  to={`/materials?category=${cat.slug}`}
                  className="px-5 py-4 border-r border-b border-line-subtle hover:bg-muted flex items-center justify-between gap-3 transition-colors group"
                >
                  <div className="min-w-0">
                    <div className="font-display font-semibold text-sm text-ink group-hover:text-brand-red transition-colors truncate">
                      {t(cat.name)}
                    </div>
                    <div className="font-mono text-[11px] text-ink-tertiary tabular-nums">
                      HSN {cat.hsnCode} • {count} {lang === 'hi' ? 'उत्पाद' : 'products'}
                    </div>
                  </div>
                  <ArrowRight
                    className="w-4 h-4 text-ink-tertiary group-hover:text-brand-red shrink-0 transition-colors"
                    aria-hidden="true"
                  />
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. AUTHORIZED WONDER CEMENT & ULTRATECH CEMENT BAND (100% Crisp Light Surface) */}
      <section className="bg-surface border-y border-line-subtle py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-4">
            <span className="text-xs font-semibold uppercase tracking-wider text-brand-red block">
              {lang === 'hi' ? 'अधिकृत सीमेंट डीलरशिप' : 'Authorized Cement Dealership'}
            </span>
            <h2 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl text-ink leading-tight">
              {lang === 'hi'
                ? 'वंडर सीमेंट एवं अल्ट्राटेक सीमेंट के विश्वसनीय डीलर'
                : 'Authenticated Dealers of Wonder Cement & UltraTech Cement'}
            </h2>
            <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
              {lang === 'hi'
                ? 'वंडर सीमेंट और अल्ट्राटेक सीमेंट के साथ-साथ HSN 2523 के अंतर्गत कैल्शियम एल्युमिनेट सीमेंट, पोर्टलैंड सीमेंट और स्लैग सीमेंट भी उपलब्ध हैं।'
                : 'Along with authenticated Wonder Cement and UltraTech Cement supply, our HSN 2523 range includes Calcium Aluminate Cement, Portland Cement, and Slag Cement.'}
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                to="/cement-dealership"
                className="h-11 px-5 rounded-xl bg-brand-red hover:bg-brand-redHover text-white font-semibold text-sm inline-flex items-center gap-2 transition-colors"
              >
                <span>{lang === 'hi' ? 'सीमेंट विवरण देखें' : 'View Cement Range'}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                to="/estimator"
                className="h-11 px-5 rounded-xl border border-line-strong hover:bg-muted bg-surface text-ink font-semibold text-sm inline-flex items-center gap-2 transition-colors"
              >
                <Calculator className="w-4 h-4 text-brand-red" aria-hidden="true" />
                <span>{lang === 'hi' ? 'सीमेंट बैग एस्टिमेटर' : 'Estimate Cement Bags'}</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="p-6 rounded-2xl border border-line-subtle bg-canvas space-y-3">
              <div className="h-1 w-12 rounded-full bg-brand-red" aria-hidden="true" />
              <div className="text-xs font-semibold uppercase tracking-wider text-brand-red">
                {lang === 'hi' ? 'अधिकृत डीलर' : 'Authorized Dealer'}
              </div>
              <h3 className="font-display font-bold text-xl text-ink">Wonder Cement</h3>
              <p className="text-sm text-ink-secondary leading-relaxed">
                {lang === 'hi'
                  ? 'आवासीय एवं स्ट्रक्चरल निर्माण कार्यों हेतु प्रमाणित वंडर सीमेंट डीलरशिप।'
                  : 'Authenticated dealership supply of Wonder Cement for home building and civil works.'}
              </p>
            </div>

            <div className="p-6 rounded-2xl border border-line-subtle bg-canvas space-y-3">
              <div className="h-1 w-12 rounded-full bg-brand-yellow" aria-hidden="true" />
              <div className="text-xs font-semibold uppercase tracking-wider text-ink-secondary">
                {lang === 'hi' ? 'अधिकृत डीलर' : 'Authorized Dealer'}
              </div>
              <h3 className="font-display font-bold text-xl text-ink">UltraTech Cement</h3>
              <p className="text-sm text-ink-secondary leading-relaxed">
                {lang === 'hi'
                  ? 'नींव, आरसीसी ढांचे एवं भवन निर्माण कार्यों हेतु प्रमाणित अल्ट्राटेक सीमेंट डीलरशिप।'
                  : 'Authenticated dealership supply of UltraTech Cement for structural and residential projects.'}
              </p>
            </div>

            <div className="sm:col-span-2 px-6 py-4 rounded-2xl border border-line-subtle bg-canvas flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <span className="font-display font-semibold text-sm text-ink">
                {lang === 'hi'
                  ? 'कैल्शियम एल्युमिनेट सीमेंट • पोर्टलैंड सीमेंट • स्लैग सीमेंट'
                  : 'Calcium Aluminate Cement • Portland Cement • Slag Cement'}
              </span>
              <span className="font-mono text-xs text-ink-secondary shrink-0 tabular-nums">
                HSN 2523
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 5. TRANSPORT SERVICES & GRAINS TRADING AGENCY */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 space-y-8">
        <div className="space-y-1.5 max-w-2xl">
          <span className="text-xs font-semibold uppercase tracking-wider text-brand-red">
            {lang === 'hi' ? 'अन्य व्यावसायिक सेवाएँ' : 'Additional Business Verticals'}
          </span>
          <h2 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl text-ink">
            {lang === 'hi'
              ? 'ट्रांसपोर्ट सेवाएँ एवं अनाज ट्रेडिंग एजेंसी'
              : 'Transport Services & Grains Trading Agency'}
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="ui-card ui-card-interactive overflow-hidden flex flex-col">
            <div className="aspect-[16/9] bg-muted overflow-hidden">
              <img
                src={MEDIA_ASSETS.transportLogistics}
                alt="Commercial material transport vehicle"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink-secondary">
                  <Truck className="w-3.5 h-3.5 text-brand-red" aria-hidden="true" />
                  <span>{lang === 'hi' ? 'ट्रांसपोर्ट विभाग' : 'Transport Division'}</span>
                </div>
                <h3 className="font-display font-bold text-xl sm:text-2xl text-ink">
                  {lang === 'hi' ? 'ट्रांसपोर्ट सेवाएँ' : 'Transport Services'}
                </h3>
                <p className="text-sm text-ink-secondary leading-relaxed">
                  {lang === 'hi'
                    ? 'निर्माण सामग्री एवं बल्क मटेरियल की ढुलाई और साइट अनलोडिंग हेतु समर्पित ट्रांसपोर्ट सुविधा।'
                    : 'Dedicated road transport services for building materials and bulk construction loads, including dumper unloading availability.'}
                </p>
              </div>
              <Link
                to="/transport"
                className="text-sm font-semibold text-brand-red hover:text-brand-redHover inline-flex items-center gap-1.5 pt-1"
              >
                <span>
                  {lang === 'hi' ? 'ट्रांसपोर्ट जानकारी देखें' : 'Explore Transport Services'}
                </span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="ui-card ui-card-interactive overflow-hidden flex flex-col">
            <div className="aspect-[16/9] bg-muted overflow-hidden">
              <img
                src={MEDIA_ASSETS.grainsTrading}
                alt="Agricultural grains trading sacks"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink-secondary">
                  <Wheat className="w-3.5 h-3.5 text-amber-700" aria-hidden="true" />
                  <span>{lang === 'hi' ? 'अनाज व्यापार विभाग' : 'Grains Division'}</span>
                </div>
                <h3 className="font-display font-bold text-xl sm:text-2xl text-ink">
                  {lang === 'hi' ? 'अनाज ट्रेडिंग एजेंसी' : 'Grains Trading Agency'}
                </h3>
                <p className="text-sm text-ink-secondary leading-relaxed">
                  {lang === 'hi'
                    ? 'कृषि अनाज की खरीद-बिक्री और व्यापार के लिए समर्पित अनाज ट्रेडिंग एजेंसी।'
                    : 'Dedicated agency dealing and trading in agricultural grains.'}
                </p>
              </div>
              <Link
                to="/grains-trading"
                className="text-sm font-semibold text-brand-red hover:text-brand-redHover inline-flex items-center gap-1.5 pt-1"
              >
                <span>{lang === 'hi' ? 'अनाज एजेंसी देखें' : 'Explore Grains Agency'}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 6. STORE LOCATION & OPERATING HOURS */}
      <section className="bg-surface border-t border-line-subtle py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 space-y-5">
            <div className="space-y-1.5">
              <span className="text-xs font-semibold uppercase tracking-wider text-brand-red">
                {lang === 'hi' ? 'पता एवं खुलने का समय' : 'Store Address & Timings'}
              </span>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-ink">
                {lang === 'hi' ? BUSINESS_INFO.nameHi : BUSINESS_INFO.name}
              </h2>
            </div>

            <div className="space-y-3 text-sm text-ink-secondary">
              <p className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-brand-red shrink-0 mt-1" aria-hidden="true" />
                <span>
                  <strong className="text-ink block">{BUSINESS_INFO.addressFull}</strong>
                  <span>{BUSINESS_INFO.addressRegion}</span>
                </span>
              </p>
              <p className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-brand-red shrink-0 mt-1" aria-hidden="true" />
                <span className="text-ink font-medium">
                  {lang === 'hi' ? BUSINESS_INFO.hoursHi : BUSINESS_INFO.hoursEn}
                </span>
              </p>
            </div>

            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href={`tel:+91${BUSINESS_INFO.phoneRaw}`}
                className="h-11 px-5 rounded-xl bg-brand-red hover:bg-brand-redHover text-white font-semibold text-sm inline-flex items-center gap-2 transition-colors"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                <span className="font-mono tabular-nums">{BUSINESS_INFO.phoneDisplay}</span>
              </a>
              <a
                href={buildWhatsAppUrl(
                  `Namaste ${BUSINESS_INFO.proprietor} ji (${BUSINESS_INFO.name}), I would like to enquire.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="h-11 px-5 rounded-xl bg-brand-yellow hover:bg-brand-yellowDeep text-ink font-semibold text-sm inline-flex items-center gap-2 transition-colors"
              >
                <MessageSquare className="w-4 h-4" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
              <a
                href={BUSINESS_INFO.googleMapsPlaceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="h-11 px-4 rounded-xl border border-line-strong hover:bg-muted text-ink font-semibold text-sm inline-flex items-center gap-2 transition-colors"
              >
                <span>{lang === 'hi' ? 'मैप खोलें' : 'Google Maps'}</span>
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 rounded-2xl overflow-hidden border border-line-subtle bg-muted h-[300px] sm:h-[340px]">
            <iframe
              title="Vansh Pathak Building Material Location Map"
              src={BUSINESS_INFO.googleMapsEmbedUrl}
              className="w-full h-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
