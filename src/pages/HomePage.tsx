import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Phone,
  Plus,
  Check,
  ExternalLink,
  Copy,
  MessageSquare,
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
import { HeroWorkbench } from '../components/HeroWorkbench';

const HERO_SLIDES = [
  {
    id: 'cement',
    num: '01',
    tabEn: 'Cement',
    tabHi: 'सीमेंट',
    titleEn: 'Authorized Wonder & UltraTech Cement Dealer in Sahaswan.',
    titleHi: 'सहसवान में वंडर एवं अल्ट्राटेक सीमेंट के प्रमाणित डीलर।',
    descEn:
      'Complete building materials yard under Proprietor Ashirwad Pathak — genuine cement, steel rods, crushed stone, wires, fasteners, material transport, and grains trading.',
    descHi:
      'प्रोप्राइटर आशीर्वाद पाठक के संचालन में असली सीमेंट, सरिया, गिट्टी, तार, हार्डवेयर, ट्रांसपोर्ट सेवाएँ और अनाज ट्रेडिंग एजेंसी एक ही स्थान पर।',
    image: MEDIA_ASSETS.heroHome,
    ctaTo: '/materials',
    ctaEn: 'Browse 21 Materials',
    ctaHi: 'सभी 21 उत्पाद देखें',
  },
  {
    id: 'structural',
    num: '02',
    tabEn: 'Steel & Stone',
    tabHi: 'सरिया व गिट्टी',
    titleEn: 'Steel Bars, Crushed Stone, GI Wires & Fasteners Ready for Dispatch.',
    titleHi: 'हॉट रोल्ड बार्स, सरिया, गिट्टी, जीआई तार व बोल्ट-स्क्रू।',
    descEn:
      '9 verified material categories across HSN 2517, 2523, 7214, 7217 & 7318 — calculate exact quantities and send your zero-price Requirement Slip directly via WhatsApp.',
    descHi:
      '9 सत्यापित श्रेणियाँ और 21 उत्पाद — तुरंत अपनी आवश्यकता अनुसार मात्रा निकालें और मटेरियल पर्ची व्हाट्सएप पर भेजें।',
    image: MEDIA_ASSETS.heroStructural,
    ctaTo: '/estimator',
    ctaEn: 'Open Quantity Estimator',
    ctaHi: 'क्वांटिटी एस्टिमेटर खोलें',
  },
  {
    id: 'transport',
    num: '03',
    tabEn: 'Transport & Grains',
    tabHi: 'ट्रांसपोर्ट व अनाज',
    titleEn: 'Dedicated Material Transport & Agricultural Grains Trading.',
    titleHi: 'मटेरियल ट्रांसपोर्ट सेवाएँ एवं कृषि अनाज ट्रेडिंग एजेंसी।',
    descEn:
      'Coordinated site transport with dumper unloading support for aggregates & bulk construction loads, alongside our regional agricultural grains trading desk.',
    descHi:
      'निर्माण सामग्री ढुलाई, डंपर अनलोडिंग सुविधा और कृषि अनाज व्यापार के लिए सातों दिन सीधी सेवा।',
    image: MEDIA_ASSETS.transportLogistics,
    ctaTo: '/transport',
    ctaEn: 'Plan Transport Load',
    ctaHi: 'ट्रांसपोर्ट प्लानर खोलें',
  },
];

const PRODUCT_FAMILIES = [
  {
    to: '/materials?category=cement',
    image: MEDIA_ASSETS.cementSupply,
    meta: 'HSN 2523 · 5 Items',
    titleEn: 'Cement Dealership',
    titleHi: 'सीमेंट डीलरशिप',
    descEn: 'Wonder, UltraTech, Portland, Slag & Calcium Aluminate.',
    descHi: 'वंडर, अल्ट्राटेक, पोर्टलैंड, स्लैग व कैल्शियम एल्युमिनेट।',
  },
  {
    to: '/materials?category=round-bars',
    image: MEDIA_ASSETS.steelBarsAngles,
    meta: 'HSN 7214 · 3 Items',
    titleEn: 'Steel Bars & Angles',
    titleHi: 'राउंड बार्स व सरिया',
    descEn: 'Hot Rolled Bars, Steel Angle Bars & Iron Rods (Sariya).',
    descHi: 'हॉट रोल्ड बार्स, स्टील एंगल बार और आयरन रॉड्स।',
  },
  {
    to: '/materials?category=crushed-stone',
    image: MEDIA_ASSETS.stoneAggregates,
    meta: 'HSN 2517 · 3 Items',
    titleEn: 'Crushed Stone & Pebbles',
    titleHi: 'क्रश्ड स्टोन व पेबल्स',
    descEn: 'Crushed Stone (Gitti), Pebbles & Pebble Stone loads.',
    descHi: 'क्रश्ड स्टोन (गिट्टी), पेबल्स और पेबल स्टोन।',
  },
  {
    to: '/materials?category=galvanized-iron-wire',
    image: MEDIA_ASSETS.wiresFasteners,
    meta: 'HSN 7217 & 7318 · 10 Items',
    titleEn: 'Wires, Bolts & Screws',
    titleHi: 'तार, बोल्ट व स्क्रू',
    descEn: 'GI & SS Wire, GI Stay Wire, Bolts, Nuts & Iron/Steel Screws.',
    descHi: 'जीआई व एसएस वायर, स्टे वायर, बोल्ट-नट व स्क्रू।',
  },
];

export function HomePage() {
  const { lang, t } = useLanguage();
  const { addItem } = useParchi();
  const [slideIdx, setSlideIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [addedBrandId, setAddedBrandId] = useState<string | null>(null);
  const [copiedAddr, setCopiedAddr] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 7000);
    return () => window.clearInterval(timer);
  }, [paused]);

  const openStatus = getStoreOpenStatus();
  const slide = HERO_SLIDES[slideIdx];

  const handleQuickBagAdd = (productId: 'wonder-cement' | 'ultratech-cement', qty: number) => {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product) return;
    addItem({
      id: product.id,
      name: product.name,
      hsnCode: product.hsnCode,
      unit: 'Bags',
      allowedUnits: product.allowedUnits,
      quantity: qty,
    });
    const feedbackKey = `${productId}-${qty}`;
    setAddedBrandId(feedbackKey);
    window.setTimeout(() => {
      setAddedBrandId((curr) => (curr === feedbackKey ? null : curr));
    }, 1400);
  };

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(BUSINESS_INFO.addressFull);
      setCopiedAddr(true);
      window.setTimeout(() => setCopiedAddr(false), 1800);
    } catch {
      // Ignore clipboard failures
    }
  };

  return (
    <div className="bg-[#f4f4f2]">
      {/* 1. FULL-BLEED PHOTOGRAPHIC HERO + FLOATING INTERACTIVE WORKBENCH */}
      <section
        className="photo-band"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <img
          src={slide.image}
          alt={slide.tabEn}
          className="photo-band-img transition-opacity duration-500"
        />
        <div className="photo-scrim-hero" aria-hidden="true" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
            {/* Left Dominant Message */}
            <div className="lg:col-span-7 space-y-4 text-white">
              <div className="text-xs font-medium text-zinc-200 flex flex-wrap items-center gap-x-2 gap-y-1">
                <span className="text-brand-yellow font-semibold">
                  {lang === 'hi' ? openStatus.labelHi : openStatus.labelEn}
                </span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">GSTIN {BUSINESS_INFO.gstin}</span>
              </div>

              <h1 className="font-display font-bold text-3xl sm:text-4xl lg:text-[2.85rem] text-white leading-[1.12] tracking-tight max-w-2xl">
                {lang === 'hi' ? slide.titleHi : slide.titleEn}
              </h1>

              <p className="text-sm sm:text-base text-zinc-200 leading-relaxed max-w-xl">
                {lang === 'hi' ? slide.descHi : slide.descEn}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  to={slide.ctaTo}
                  className="h-11 px-5 rounded-lg bg-brand-red hover:bg-brand-redHover text-white font-semibold text-sm inline-flex items-center gap-2 transition-colors whitespace-nowrap"
                >
                  <span>{lang === 'hi' ? slide.ctaHi : slide.ctaEn}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>

                <a
                  href={`tel:+91${BUSINESS_INFO.phoneRaw}`}
                  className="h-11 px-4 rounded-lg bg-black/50 hover:bg-black/70 backdrop-blur-sm border border-white/30 text-white font-mono font-semibold text-sm inline-flex items-center gap-2 transition-colors whitespace-nowrap tabular-nums"
                >
                  <Phone className="w-4 h-4 text-brand-yellow" aria-hidden="true" />
                  <span>{BUSINESS_INFO.phoneDisplay}</span>
                </a>
              </div>

              {/* Compact 3-Pillar Hero Switcher */}
              <div
                className="pt-3 grid grid-cols-3 gap-2 max-w-xl"
                role="tablist"
                aria-label="Business pillars"
              >
                {HERO_SLIDES.map((item, idx) => {
                  const active = idx === slideIdx;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setSlideIdx(idx)}
                      className={`px-3 py-2 rounded-lg text-left transition-colors cursor-pointer border ${
                        active
                          ? 'bg-white text-ink border-white'
                          : 'bg-black/40 hover:bg-black/60 text-zinc-200 border-white/15'
                      }`}
                    >
                      <span
                        className={`block font-mono text-[10px] font-bold tabular-nums ${
                          active ? 'text-brand-red' : 'text-brand-yellow'
                        }`}
                      >
                        {item.num}
                      </span>
                      <span className="block text-xs font-semibold truncate mt-0.5">
                        {lang === 'hi' ? item.tabHi : item.tabEn}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right Interactive Utility Dock (TCI Express / UltraTech inspired) */}
            <div className="lg:col-span-5">
              <HeroWorkbench />
            </div>
          </div>
        </div>

        {/* Anchored Statutory Strip (Zero Whitespace Gap) */}
        <div className="relative bg-[#141518]/95 border-t border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 grid grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
            <div>
              <span className="text-zinc-400 block">
                {lang === 'hi' ? 'प्रोप्राइटर' : 'Proprietor'}
              </span>
              <span className="font-semibold text-white">{BUSINESS_INFO.proprietor}</span>
            </div>
            <div>
              <span className="text-zinc-400 block">
                {lang === 'hi' ? 'अधिकृत डीलरशिप' : 'Authorized Dealership'}
              </span>
              <span className="font-semibold text-brand-yellow">Wonder & UltraTech Cement</span>
            </div>
            <div>
              <span className="text-zinc-400 block">
                {lang === 'hi' ? 'पंजीकृत फर्म' : 'Statutory Profile'}
              </span>
              <span className="font-semibold text-white">
                {BUSINESS_INFO.legalStatus} · {BUSINESS_INFO.yearsExperience} (GST {BUSINESS_INFO.gstRegistrationYear})
              </span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <div>
                <span className="text-zinc-400 block">
                  {lang === 'hi' ? 'स्थान' : 'Location'}
                </span>
                <span className="font-semibold text-white">Dehgawan, Sahaswan (UP)</span>
              </div>
              <Link
                to="/about"
                className="text-brand-yellow hover:underline font-semibold shrink-0 whitespace-nowrap"
              >
                {lang === 'hi' ? 'GST विवरण' : 'GST Info'}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. VISUAL PHOTOGRAPHIC PRODUCT FAMILIES + 9-CATEGORY FAST DIRECTORY */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs font-semibold text-brand-red">
              {lang === 'hi' ? '9 श्रेणियाँ · 21 सत्यापित उत्पाद' : '9 Categories · 21 Verified Products'}
            </p>
            <h2 className="font-display font-bold text-xl sm:text-2xl text-ink">
              {lang === 'hi' ? 'निर्माण सामग्री एवं हार्डवेयर श्रृंखला' : 'Building Materials & Hardware Range'}
            </h2>
          </div>

          <Link
            to="/materials"
            className="text-xs sm:text-sm font-semibold text-brand-red hover:text-brand-redHover inline-flex items-center gap-1 whitespace-nowrap"
          >
            <span>{lang === 'hi' ? 'संपूर्ण कैटलॉग खोलें' : 'Open Full Catalog'}</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Full-Bleed Photo Overlay Cards (No flat white emptiness) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {PRODUCT_FAMILIES.map((fam) => (
            <Link
              key={fam.titleEn}
              to={fam.to}
              className="group relative rounded-xl overflow-hidden aspect-[4/3] bg-zinc-900 shadow-md border border-zinc-200/70"
            >
              <img
                src={fam.image}
                alt={fam.titleEn}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="photo-scrim-card" aria-hidden="true" />
              <div className="absolute inset-x-0 bottom-0 p-4 text-white space-y-1">
                <div className="font-mono text-[11px] text-brand-yellow tabular-nums">{fam.meta}</div>
                <h3 className="font-display font-bold text-base sm:text-lg leading-tight group-hover:text-brand-yellow transition-colors">
                  {lang === 'hi' ? fam.titleHi : fam.titleEn}
                </h3>
                <p className="text-xs text-zinc-200 line-clamp-2">
                  {lang === 'hi' ? fam.descHi : fam.descEn}
                </p>
              </div>
            </Link>
          ))}
        </div>

        {/* Compact 9-Category Fast-Jump Strip */}
        <div className="bg-white rounded-xl border border-zinc-200 p-3 sm:p-4">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-9 gap-2">
            {CATEGORIES.map((cat) => {
              const count = PRODUCTS.filter((p) => p.categorySlug === cat.slug).length;
              return (
                <Link
                  key={cat.slug}
                  to={`/materials?category=${cat.slug}`}
                  className="px-2.5 py-2 rounded-lg bg-zinc-50 hover:bg-red-50 border border-zinc-200 hover:border-brand-red transition-colors text-left"
                >
                  <div className="font-display font-semibold text-xs text-ink truncate">
                    {t(cat.name)}
                  </div>
                  <div className="font-mono text-[10px] text-zinc-500 tabular-nums mt-0.5">
                    HSN {cat.hsnCode} · {count}
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. FULL-BLEED PHOTOGRAPHIC WONDER & ULTRATECH CEMENT SHOWCASE */}
      <section className="photo-band border-y border-zinc-800">
        <img
          src={MEDIA_ASSETS.cementSupply}
          alt="Authorized cement warehouse supply"
          loading="lazy"
          className="photo-band-img"
        />
        <div className="photo-scrim-banner" aria-hidden="true" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-9 space-y-5">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-1 max-w-2xl">
              <p className="text-xs font-semibold text-brand-yellow">
                {lang === 'hi' ? 'अधिकृत सीमेंट डीलरशिप · HSN 2523' : 'Authorized Cement Dealership · HSN 2523'}
              </p>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-white">
                {lang === 'hi'
                  ? 'वंडर सीमेंट एवं अल्ट्राटेक सीमेंट — तुरंत पर्ची में जोड़ें'
                  : 'Wonder Cement & UltraTech Cement — Quick Order Desk'}
              </h2>
            </div>

            <Link
              to="/cement-dealership"
              className="h-10 px-4 rounded-lg bg-white/15 hover:bg-white/25 border border-white/25 text-white font-semibold text-xs sm:text-sm inline-flex items-center gap-1.5 self-start md:self-auto whitespace-nowrap"
            >
              <span>{lang === 'hi' ? 'सीमेंट सलाहकार खोलें' : 'Open Cement Advisor'}</span>
              <ArrowRight className="w-4 h-4 text-brand-yellow" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Wonder Cement Interactive Card */}
            <div className="rounded-xl bg-white/95 backdrop-blur-xs p-5 text-ink space-y-3 border border-white/20">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <span className="text-xs font-semibold text-brand-red">
                    {lang === 'hi' ? 'प्रमाणित एवं विश्वसनीय डीलर' : 'Authenticated & Trusted Dealer'}
                  </span>
                  <h3 className="font-display font-bold text-xl text-ink">Wonder Cement</h3>
                </div>
                <span className="font-mono text-xs text-zinc-500 tabular-nums">HSN 2523</span>
              </div>
              <p className="text-xs sm:text-sm text-zinc-600">
                {lang === 'hi'
                  ? 'आरसीसी छत, कॉलम, चिनाई और प्लास्टर के लिए असली वंडर सीमेंट स्टॉक।'
                  : 'Genuine dealership supply for RCC slabs, columns, brickwork, and plaster.'}
              </p>
              <div className="flex flex-wrap items-center gap-2 pt-1">
                {[10, 50, 100].map((qty) => {
                  const key = `wonder-cement-${qty}`;
                  const done = addedBrandId === key;
                  return (
                    <button
                      key={qty}
                      type="button"
                      onClick={() => handleQuickBagAdd('wonder-cement', qty)}
                      className={`h-9 px-3 rounded-lg text-xs font-semibold inline-flex items-center gap-1 transition-colors cursor-pointer tabular-nums ${
                        done
                          ? 'bg-emerald-700 text-white'
                          : 'bg-brand-red hover:bg-brand-redHover text-white'
                      }`}
                    >
                      {done ? (
                        <Check className="w-3.5 h-3.5" aria-hidden="true" />
                      ) : (
                        <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                      )}
                      <span>
                        {done
                          ? lang === 'hi'
                            ? 'जुड़ गया'
                            : 'Added'
                          : `${qty} ${lang === 'hi' ? 'बैग' : 'Bags'}`}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* UltraTech Cement Interactive Card */}
            <div className="rounded-xl bg-white/95 backdrop-blur-xs p-5 text-ink space-y-3 border border-white/20">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <span className="text-xs font-semibold text-amber-800">
                    {lang === 'hi' ? 'प्रमाणित एवं विश्वसनीय डीलर' : 'Authenticated & Trusted Dealer'}
                  </span>
                  <h3 className="font-display font-bold text-xl text-ink">UltraTech Cement</h3>
                </div>
                <span className="font-mono text-xs text-zinc-500 tabular-nums">HSN 2523</span>
              </div>
              <p className="text-xs sm:text-sm text-zinc-600">
                {lang === 'hi'
                  ? 'नींव, बीम, छत और मजबूत गृह निर्माण के लिए असली अल्ट्राटेक सीमेंट स्टॉक।'
                  : 'Genuine dealership supply for foundations, beams, slabs, and complete home building.'}
              </p>
              <div className="flex flex-wrap items-center gap-2 pt-1">
                {[10, 50, 100].map((qty) => {
                  const key = `ultratech-cement-${qty}`;
                  const done = addedBrandId === key;
                  return (
                    <button
                      key={qty}
                      type="button"
                      onClick={() => handleQuickBagAdd('ultratech-cement', qty)}
                      className={`h-9 px-3 rounded-lg text-xs font-semibold inline-flex items-center gap-1 transition-colors cursor-pointer tabular-nums ${
                        done
                          ? 'bg-emerald-700 text-white'
                          : 'bg-brand-yellow hover:bg-brand-yellowDeep text-ink'
                      }`}
                    >
                      {done ? (
                        <Check className="w-3.5 h-3.5" aria-hidden="true" />
                      ) : (
                        <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                      )}
                      <span>
                        {done
                          ? lang === 'hi'
                            ? 'जुड़ गया'
                            : 'Added'
                          : `${qty} ${lang === 'hi' ? 'बैग' : 'Bags'}`}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <p className="text-xs text-zinc-300">
            {lang === 'hi'
              ? 'साथ ही उपलब्ध (HSN 2523): कैल्शियम एल्युमिनेट सीमेंट · पोर्टलैंड सीमेंट · स्लैग सीमेंट'
              : 'Also supplied under HSN 2523: Calcium Aluminate Cement · Portland Cement · Slag Cement'}
          </p>
        </div>
      </section>

      {/* 4. SPLIT PHOTOGRAPHIC VERTICALS: TRANSPORT SERVICES & GRAINS TRADING AGENCY */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Transport Services Photo Panel */}
          <div className="photo-band rounded-xl min-h-[260px] flex items-end border border-zinc-200 shadow-md">
            <img
              src={MEDIA_ASSETS.transportLogistics}
              alt="Material transport truck on highway"
              loading="lazy"
              className="photo-band-img"
            />
            <div className="photo-scrim-card" aria-hidden="true" />
            <div className="relative p-6 text-white space-y-2.5 w-full">
              <div className="text-xs font-semibold text-brand-yellow">
                {lang === 'hi' ? 'ट्रांसपोर्ट विभाग · डंपर अनलोडिंग सुविधा' : 'Transport Division · Dumper Unloading Support'}
              </div>
              <h2 className="font-display font-bold text-xl sm:text-2xl">
                {lang === 'hi' ? 'मटेरियल ट्रांसपोर्ट सेवाएँ' : 'Material Transport Services'}
              </h2>
              <p className="text-xs sm:text-sm text-zinc-200 max-w-lg">
                {lang === 'hi'
                  ? 'सीमेंट, सरिया, क्रश्ड स्टोन व बल्क लोड के लिए लोड वजन निकालें और सीधे वाहन बुक करें।'
                  : 'Calculate payload tonnage, get vehicle class suggestions, and dispatch cement, steel, and bulk aggregates.'}
              </p>
              <div className="pt-1 flex flex-wrap gap-2">
                <Link
                  to="/transport"
                  className="h-9 px-4 rounded-lg bg-brand-red hover:bg-brand-redHover text-white font-semibold text-xs inline-flex items-center gap-1.5 transition-colors"
                >
                  <span>{lang === 'hi' ? 'लोड प्लानर खोलें' : 'Open Load Planner'}</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>

          {/* Grains Trading Agency Photo Panel */}
          <div className="photo-band rounded-xl min-h-[260px] flex items-end border border-zinc-200 shadow-md">
            <img
              src={MEDIA_ASSETS.grainsTrading}
              alt="Agricultural grains trading warehouse"
              loading="lazy"
              className="photo-band-img"
            />
            <div className="photo-scrim-card" aria-hidden="true" />
            <div className="relative p-6 text-white space-y-2.5 w-full">
              <div className="text-xs font-semibold text-brand-yellow">
                {lang === 'hi' ? 'अनाज व्यापार विभाग · सहसवान' : 'Grains Trading Division · Sahaswan'}
              </div>
              <h2 className="font-display font-bold text-xl sm:text-2xl">
                {lang === 'hi' ? 'अनाज ट्रेडिंग एजेंसी' : 'Grains Trading Agency'}
              </h2>
              <p className="text-xs sm:text-sm text-zinc-200 max-w-lg">
                {lang === 'hi'
                  ? 'कृषि अनाज की खरीद-बिक्री हेतु बोरी व क्विंटल वजन गणना करें और सीधे संपर्क करें।'
                  : 'Calculate sack-to-quintal lot weights and connect directly with Proprietor Ashirwad Pathak for agricultural grain trading.'}
              </p>
              <div className="pt-1 flex flex-wrap gap-2">
                <Link
                  to="/grains-trading"
                  className="h-9 px-4 rounded-lg bg-brand-yellow hover:bg-brand-yellowDeep text-ink font-semibold text-xs inline-flex items-center gap-1.5 transition-colors"
                >
                  <span>{lang === 'hi' ? 'अनाज लॉट कैलकुलेटर' : 'Open Lot Calculator'}</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. COMPACT STORE LOCATION & LIVE MAP BAND */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
        <div className="bg-white rounded-xl border border-zinc-200 overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-5 p-5 sm:p-6 flex flex-col justify-between gap-4">
            <div className="space-y-2">
              <p className="text-xs font-semibold text-brand-red">
                {lang === 'hi' ? 'स्टोर एवं यार्ड लोकेशन' : 'Verified Store & Yard'}
              </p>
              <h2 className="font-display font-bold text-xl text-ink">
                {lang === 'hi' ? BUSINESS_INFO.nameHi : BUSINESS_INFO.name}
              </h2>
              <p className="text-sm font-medium text-ink leading-snug">
                {BUSINESS_INFO.addressFull}
              </p>
              <p className="text-xs text-zinc-600">
                {BUSINESS_INFO.addressRegion} · {lang === 'hi' ? BUSINESS_INFO.hoursHi : BUSINESS_INFO.hoursEn}
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              <a
                href={`tel:+91${BUSINESS_INFO.phoneRaw}`}
                className="h-9 px-3.5 rounded-lg bg-brand-red hover:bg-brand-redHover text-white font-mono font-semibold text-xs inline-flex items-center gap-1.5 tabular-nums"
              >
                <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{BUSINESS_INFO.phoneDisplay}</span>
              </a>

              <a
                href={buildWhatsAppUrl(`Namaste ${BUSINESS_INFO.proprietor} ji (${BUSINESS_INFO.name}), I would like to enquire.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="h-9 px-3.5 rounded-lg bg-brand-yellow hover:bg-brand-yellowDeep text-ink font-semibold text-xs inline-flex items-center gap-1.5"
              >
                <MessageSquare className="w-3.5 h-3.5" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={handleCopyAddress}
                className="h-9 px-3 rounded-lg border border-zinc-300 hover:bg-zinc-100 text-ink font-medium text-xs inline-flex items-center gap-1.5 cursor-pointer"
              >
                {copiedAddr ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
                    <span>{lang === 'hi' ? 'कॉपी हुआ' : 'Copied'}</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{lang === 'hi' ? 'पता कॉपी' : 'Copy Address'}</span>
                  </>
                )}
              </button>

              <a
                href={BUSINESS_INFO.googleMapsPlaceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="h-9 px-3 rounded-lg border border-zinc-300 hover:bg-zinc-100 text-ink font-medium text-xs inline-flex items-center gap-1.5"
              >
                <span>Maps</span>
                <ExternalLink className="w-3.5 h-3.5 text-brand-red" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 min-h-[240px] bg-zinc-100 border-t lg:border-t-0 lg:border-l border-zinc-200">
            <iframe
              title="Google Map — 3JVG+4QP देहगवां, Padariya, Antar, Uttar Pradesh 243638"
              src={BUSINESS_INFO.googleMapsEmbedUrl}
              className="w-full h-full min-h-[240px] border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
