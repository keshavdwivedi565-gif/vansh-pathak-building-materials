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
  Building2,
  FileCheck2,
} from 'lucide-react';
import {
  BUSINESS_INFO,
  CATEGORIES,
  PRODUCTS,
  getStoreOpenStatus,
} from '../data/businessData';
import { MEDIA_ASSETS, CATEGORY_IMAGES } from '../data/mediaAssets';
import { useLanguage } from '../context/LanguageContext';
import { useParchi } from '../context/ParchiContext';
import { Reveal } from '../components/Reveal';
import { StructuredEnquiryForm } from '../components/StructuredEnquiryForm';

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
      'Supplying genuine Wonder Cement, UltraTech Cement, Calcium Aluminate, Portland, and Slag Cement alongside complete structural building materials in Sahaswan, Budaun.',
    descHi:
      'सहसवान (बदायूँ) में वंडर सीमेंट, अल्ट्राटेक सीमेंट, पोर्टलैंड, स्लैग व कैल्शियम एल्युमिनेट सीमेंट सहित संपूर्ण निर्माण सामग्री की विश्वसनीय आपूर्ति।',
    image: MEDIA_ASSETS.heroHome,
    captionEn: 'Authorized Wonder Cement & UltraTech Cement Dealership • HSN 2523',
    captionHi: 'प्रमाणित वंडर एवं अल्ट्राटेक सीमेंट डीलरशिप • HSN 2523',
    primaryTo: '/cement-dealership',
    primaryEn: 'Cement Dealership',
    primaryHi: 'सीमेंट डीलरशिप देखें',
    enquiryDivision: 'cement',
  },
  {
    id: 'materials',
    num: '02',
    cardTitleEn: '9 Material Categories',
    cardTitleHi: '9 मटेरियल श्रेणियाँ',
    cardSubEn: 'Steel, Wires, Stone & Fasteners',
    cardSubHi: 'सरिया, तार, गिट्टी व फास्टनर्स',
    icon: Layers,
    titleEn: 'Structural Steel, Wires, Stone Aggregates & Hardware Under One Roof.',
    titleHi: 'राउंड बार्स, तार, क्रश्ड स्टोन, पेबल्स एवं बोल्ट-स्क्रू एक ही स्थान पर।',
    descEn:
      'Comprehensive trade range covering Round Bars, Galvanized Iron Wire, Stainless Steel Wire, Crushed Stone, Pebbles, Metal Bolts, Iron Screws, and Steel Screws.',
    descHi:
      'हॉट रोल्ड बार्स, स्टील एंगल बार, आयरन रॉड्स (सरिया), जीआई व स्टेनलेस तार, क्रश्ड स्टोन, पेबल्स, बोल्ट-नट व स्टील स्क्रू।',
    image: MEDIA_ASSETS.heroStructural,
    captionEn: '9 Verified Categories • 21 Listed Products • GSTIN 09LXRPS7510J1ZG',
    captionHi: '9 श्रेणियाँ • 21 उत्पाद • GSTIN 09LXRPS7510J1ZG',
    primaryTo: '/materials',
    primaryEn: 'Explore Materials Catalog',
    primaryHi: 'मटेरियल कैटलॉग खोलें',
    enquiryDivision: 'steel',
  },
  {
    id: 'divisions',
    num: '03',
    cardTitleEn: 'Transport & Grains',
    cardTitleHi: 'ट्रांसपोर्ट व अनाज',
    cardSubEn: 'Logistics & Grains Agency',
    cardSubHi: 'ढुलाई व अनाज ट्रेडिंग',
    icon: Truck,
    titleEn: 'Material Transport Services & Dedicated Grains Trading Agency.',
    titleHi: 'मटेरियल ट्रांसपोर्ट सेवाएँ एवं समर्पित अनाज ट्रेडिंग एजेंसी।',
    descEn:
      'Operated under Proprietor Ashirwad Pathak — providing reliable road transport for construction loads and running an established agricultural grains trading agency.',
    descHi:
      'प्रोप्राइटर आशीर्वाद पाठक के प्रत्यक्ष संचालन में निर्माण सामग्री ट्रांसपोर्ट सेवाएँ तथा कृषि अनाज खरीद-बिक्री एजेंसी।',
    image: MEDIA_ASSETS.transportLogistics,
    captionEn: 'Opens 8:00 AM – Closes 8:00 PM • Open All 7 Days',
    captionHi: 'सुबह 8:00 बजे से रात 8:00 बजे तक • सातों दिन खुला',
    primaryTo: '/transport',
    primaryEn: 'Transport Division',
    primaryHi: 'ट्रांसपोर्ट विभाग देखें',
    enquiryDivision: 'transport',
  },
];

export function HomePage() {
  const { lang, t } = useLanguage();
  const { openEnquiry } = useParchi();
  const [chapterIdx, setChapterIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setChapterIdx((prev) => (prev + 1) % HERO_CHAPTERS.length);
    }, 6800);
    return () => window.clearInterval(timer);
  }, [paused]);

  const openStatus = getStoreOpenStatus();
  const chapter = HERO_CHAPTERS[chapterIdx];

  return (
    <div className="bg-canvas">
      {/* 1. ARCHITECTURAL CORPORATE HERO */}
      <section
        className="bg-surface border-b border-line-subtle"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-12 lg:py-16 space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div key={chapter.id} className="lg:col-span-6 space-y-5 animate-view-enter">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-muted border border-line-subtle text-xs font-semibold text-ink">
                <span
                  className={`w-2 h-2 rounded-sm ${
                    openStatus.isOpen ? 'bg-emerald-600' : 'bg-amber-600'
                  }`}
                  aria-hidden="true"
                />
                <span>{lang === 'hi' ? openStatus.labelHi : openStatus.labelEn}</span>
              </div>

              <h1 className="font-display font-bold text-3xl sm:text-4xl lg:text-[2.65rem] text-ink leading-[1.16]">
                {lang === 'hi' ? chapter.titleHi : chapter.titleEn}
              </h1>

              <p className="text-base sm:text-[17px] text-ink-secondary leading-relaxed max-w-xl">
                {lang === 'hi' ? chapter.descHi : chapter.descEn}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => openEnquiry({ division: chapter.enquiryDivision })}
                  className="h-11 px-5 rounded-md bg-brand-red hover:bg-brand-redHover text-white font-semibold text-sm inline-flex items-center gap-2 transition-colors cursor-pointer"
                >
                  <MessageSquare className="w-4 h-4" aria-hidden="true" />
                  <span>{lang === 'hi' ? 'व्यापारिक पूछताछ करें' : 'Send Business Enquiry'}</span>
                </button>

                <Link
                  to={chapter.primaryTo}
                  className="h-11 px-5 rounded-md border border-line-strong hover:bg-muted bg-surface text-ink font-semibold text-sm inline-flex items-center gap-2 transition-colors"
                >
                  <span>{lang === 'hi' ? chapter.primaryHi : chapter.primaryEn}</span>
                  <ArrowRight className="w-4 h-4 text-brand-red" aria-hidden="true" />
                </Link>

                <a
                  href={`tel:+91${BUSINESS_INFO.phoneRaw}`}
                  className="h-11 px-4 rounded-md bg-muted hover:bg-zinc-200/70 border border-line-subtle text-ink font-mono font-semibold text-xs sm:text-sm inline-flex items-center gap-2 transition-colors tabular-nums"
                >
                  <Phone className="w-4 h-4 text-brand-red" aria-hidden="true" />
                  <span>{BUSINESS_INFO.phoneDisplay}</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative rounded-lg overflow-hidden border border-line-strong bg-muted aspect-[4/3] sm:aspect-[16/10] shadow-card">
                <img
                  key={chapter.image}
                  src={chapter.image}
                  alt={chapter.captionEn}
                  className="w-full h-full object-cover animate-image-settle"
                />
                <div className="absolute bottom-3 left-3 right-3 sm:right-auto bg-white/95 backdrop-blur-md px-3.5 py-2 rounded-md border border-line-subtle flex items-center gap-2 shadow-sm">
                  <ShieldCheck className="w-4 h-4 text-brand-red shrink-0" aria-hidden="true" />
                  <span className="text-xs font-semibold text-ink truncate">
                    {lang === 'hi' ? chapter.captionHi : chapter.captionEn}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* 3 Structured Architectural Pillar Cards */}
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
                  className={`p-4 rounded-md border text-left transition-all flex items-start gap-3.5 cursor-pointer ${
                    active
                      ? 'bg-surface border-l-4 border-l-brand-red border-y-line-strong border-r-line-strong shadow-sm'
                      : 'bg-canvas hover:bg-muted border-line-subtle'
                  }`}
                >
                  <div
                    className={`w-10 h-10 rounded-md flex items-center justify-center shrink-0 transition-colors ${
                      active
                        ? 'bg-brand-red text-white'
                        : 'bg-surface border border-line-subtle text-ink-secondary'
                    }`}
                  >
                    <Icon className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <span
                      className={`font-mono text-[11px] font-bold block tabular-nums ${
                        active ? 'text-brand-red' : 'text-ink-tertiary'
                      }`}
                    >
                      {item.num}
                    </span>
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
      </section>

      {/* 2. FIRM & PROPRIETOR INTRODUCTION SECTION (Corporate Identity & Trust) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Editorial Showroom / Yard Visual */}
            <div className="lg:col-span-5 space-y-3">
              <div className="rounded-lg overflow-hidden border border-line-strong bg-muted aspect-[4/3] shadow-card">
                <img
                  src={MEDIA_ASSETS.firmYardOverview}
                  alt="Organized building materials and steel stockhouse"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3.5 rounded-md bg-surface border border-line-subtle">
                  <span className="text-[11px] uppercase tracking-wider font-semibold text-ink-tertiary block">
                    {lang === 'hi' ? 'जीएसटी पंजीकरण' : 'GST Registered'}
                  </span>
                  <span className="font-mono font-bold text-xs sm:text-sm text-brand-red mt-0.5 block tabular-nums">
                    {BUSINESS_INFO.gstin}
                  </span>
                </div>
                <div className="p-3.5 rounded-md bg-surface border border-line-subtle">
                  <span className="text-[11px] uppercase tracking-wider font-semibold text-ink-tertiary block">
                    {lang === 'hi' ? 'स्थापित अनुभव' : 'Standing & Scope'}
                  </span>
                  <span className="font-display font-bold text-xs sm:text-sm text-ink mt-0.5 block">
                    Since {BUSINESS_INFO.gstRegistrationYear} • {BUSINESS_INFO.yearsExperience}
                  </span>
                </div>
              </div>
            </div>

            {/* Executive Firm Introduction */}
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-red">
                <Building2 className="w-4 h-4" aria-hidden="true" />
                <span>
                  {lang === 'hi'
                    ? 'फर्म परिचय एवं नेतृत्व'
                    : 'Company Introduction & Proprietorship'}
                </span>
              </div>

              <h2 className="font-display font-bold text-2xl sm:text-3xl lg:text-[2.15rem] text-ink leading-snug">
                {lang === 'hi'
                  ? 'वंश पाठक बिल्डिंग मटेरियल — सहसवान (बदायूँ) का एक प्रतिष्ठित व बहु-विभागीय व्यापारिक प्रतिष्ठान'
                  : 'Vansh Pathak Building Material — A Trusted Multi-Division Enterprise in Sahaswan, Budaun'}
              </h2>

              <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
                {lang === 'hi'
                  ? `प्रोप्राइटर ${BUSINESS_INFO.proprietorHi} के प्रत्यक्ष नेतृत्व में संचालित वंश पाठक बिल्डिंग मटेरियल (देहगवां, पड़रिया, अंतर — उत्तर प्रदेश 243638) घर निर्माताओं, सिविल ठेकेदारों, फैब्रिकेशन वर्कशॉप्स और किसानों के लिए एक विश्वसनीय केंद्र है। जीएसटी-पंजीकृत प्रोप्राइटरशिप फर्म के रूप में हम प्रामाणिक ब्रांडेड सामग्री और व्यक्तिगत जवाबदेही को सर्वोच्च प्राथमिकता देते हैं।`
                  : `Led directly by Proprietor ${BUSINESS_INFO.proprietor}, ${BUSINESS_INFO.name} operates from Dehgawan, Padariya, Antar (Sahaswan, District Budaun, UP 243638) as a GST-registered proprietorship serving individual home builders, civil contractors, fabrication workshops, and regional farmers with direct proprietor accountability.`}
              </p>

              <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
                {lang === 'hi'
                  ? 'हमारी फर्म चार प्रमुख स्तंभों को एक ही छत के नीचे जोड़ती है: वंडर सीमेंट एवं अल्ट्राटेक सीमेंट की अधिकृत डीलरशिप, 9 प्रमाणित निर्माण व हार्डवेयर श्रेणियाँ (सरिया, एंगल, तार, गिट्टी, पेबल्स, बोल्ट-नट व स्क्रू), समर्पित मटेरियल ट्रांसपोर्ट सेवाएँ और कृषि अनाज ट्रेडिंग एजेंसी।'
                  : 'Under one roof, the firm integrates four core operations: Authorized Dealership of Wonder Cement and UltraTech Cement, 9 verified construction & hardware material categories, dedicated Material Transport Services, and an established Grains Trading Agency.'}
              </p>

              {/* Direct Proprietor Contact Strip */}
              <div className="p-4 sm:p-5 rounded-md bg-surface border border-line-strong flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-0.5">
                  <div className="text-xs font-semibold text-ink-tertiary uppercase tracking-wider">
                    {lang === 'hi' ? 'प्रोप्राइटर संपर्क डेस्क' : 'Direct Proprietor Desk'}
                  </div>
                  <div className="font-display font-bold text-base text-ink">
                    {BUSINESS_INFO.proprietor} •{' '}
                    <span className="font-mono text-brand-red tabular-nums">
                      {BUSINESS_INFO.phoneDisplay}
                    </span>
                  </div>
                  <div className="text-xs text-ink-secondary">
                    {lang === 'hi' ? BUSINESS_INFO.hoursHi : BUSINESS_INFO.hoursEn}
                  </div>
                </div>

                <div className="flex flex-wrap gap-2.5 shrink-0">
                  <Link
                    to="/about"
                    className="h-10 px-4 rounded-md border border-line-strong hover:bg-muted bg-canvas text-ink font-semibold text-xs sm:text-sm inline-flex items-center gap-1.5 transition-colors"
                  >
                    <FileCheck2 className="w-4 h-4 text-brand-red" aria-hidden="true" />
                    <span>{lang === 'hi' ? 'फर्म व HSN विवरण' : 'GST & HSN Profile'}</span>
                  </Link>
                  <button
                    type="button"
                    onClick={() => openEnquiry()}
                    className="h-10 px-4 rounded-md bg-brand-red hover:bg-brand-redHover text-white font-semibold text-xs sm:text-sm inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <span>{lang === 'hi' ? 'सीधी पूछताछ' : 'Direct Enquiry'}</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* 3. VISUAL DIRECTORY OF ALL 9 VERIFIED MATERIAL CATEGORIES */}
      <section className="bg-surface border-y border-line-subtle py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-1.5 max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-wider text-brand-red">
                {lang === 'hi'
                  ? 'उत्पाद पोर्टफोलियो • 9 श्रेणियाँ • 21 उत्पाद'
                  : 'Product Portfolio • 9 Categories • 21 Listed Items'}
              </span>
              <h2 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl text-ink">
                {lang === 'hi'
                  ? 'निर्माण सामग्री एवं हार्डवेयर श्रेणियाँ'
                  : 'Construction Materials & Hardware Divisions'}
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                to="/estimator"
                className="h-10 px-4 rounded-md border border-line-strong hover:bg-muted bg-canvas text-ink font-semibold text-xs sm:text-sm inline-flex items-center gap-2 transition-colors"
              >
                <Calculator className="w-4 h-4 text-brand-red" aria-hidden="true" />
                <span>{lang === 'hi' ? 'मात्रा एस्टिमेटर' : 'Quantity Estimator'}</span>
              </Link>
              <Link
                to="/materials"
                className="h-10 px-4 rounded-md bg-brand-red hover:bg-brand-redHover text-white font-semibold text-xs sm:text-sm inline-flex items-center gap-2 transition-colors"
              >
                <span>{lang === 'hi' ? 'संपूर्ण कैटलॉग' : 'Full Product Directory'}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* 9 Category Photo Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {CATEGORIES.map((cat, index) => {
              const count = PRODUCTS.filter((p) => p.categorySlug === cat.slug).length;
              return (
                <Reveal key={cat.slug} delayMs={(index % 3) * 50}>
                  <div className="ui-card ui-card-interactive overflow-hidden h-full flex flex-col">
                    <Link
                      to={`/materials?category=${cat.slug}`}
                      className="block relative aspect-[16/9] bg-muted overflow-hidden group"
                    >
                      <img
                        src={CATEGORY_IMAGES[cat.slug]}
                        alt={t(cat.name)}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <span className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded-sm bg-white/95 border border-line-subtle font-mono text-[11px] font-semibold text-ink tabular-nums">
                        HSN {cat.hsnCode}
                      </span>
                    </Link>

                    <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                      <div className="space-y-1.5">
                        <div className="flex items-center justify-between gap-2">
                          <Link
                            to={`/materials?category=${cat.slug}`}
                            className="font-display font-bold text-lg text-ink hover:text-brand-red transition-colors"
                          >
                            {t(cat.name)}
                          </Link>
                          <span className="text-xs font-medium text-ink-tertiary shrink-0">
                            {count} {lang === 'hi' ? 'उत्पाद' : count === 1 ? 'item' : 'items'}
                          </span>
                        </div>
                        <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed">
                          {lang === 'hi' ? cat.summaryHi : cat.verbatimSummary}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-line-subtle flex items-center justify-between gap-2">
                        <Link
                          to={`/materials?category=${cat.slug}`}
                          className="text-xs font-semibold text-ink hover:text-brand-red inline-flex items-center gap-1 transition-colors"
                        >
                          <span>{lang === 'hi' ? 'उत्पाद देखें' : 'View Products'}</span>
                          <ArrowRight className="w-3.5 h-3.5 text-brand-red" aria-hidden="true" />
                        </Link>

                        <button
                          type="button"
                          onClick={() =>
                            openEnquiry({
                              division:
                                cat.slug === 'cement'
                                  ? 'cement'
                                  : cat.slug === 'round-bars'
                                    ? 'steel'
                                    : cat.slug.includes('wire')
                                      ? 'wires'
                                      : cat.slug === 'crushed-stone' || cat.slug === 'pebbles'
                                        ? 'aggregates'
                                        : 'fasteners',
                              productName: cat.name.en,
                            })
                          }
                          className="px-2.5 py-1 rounded-sm bg-muted hover:bg-red-50 border border-line-subtle hover:border-red-200 text-xs font-semibold text-ink hover:text-brand-red transition-colors cursor-pointer"
                        >
                          {lang === 'hi' ? 'पूछताछ करें' : 'Enquire'}
                        </button>
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. AUTHORIZED WONDER CEMENT & ULTRATECH CEMENT SHOWCASE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <Reveal>
          <div className="ui-card overflow-hidden grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-5 bg-muted min-h-[260px]">
              <img
                src={MEDIA_ASSETS.cementSupply}
                alt="Authorized cement dealership supply"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 space-y-6">
              <div className="space-y-2">
                <span className="text-xs font-bold uppercase tracking-wider text-brand-red block">
                  {lang === 'hi'
                    ? 'अधिकृत सीमेंट डीलरशिप • HSN 2523'
                    : 'Authorized Cement Dealership • HSN 2523'}
                </span>
                <h2 className="font-display font-bold text-2xl sm:text-3xl text-ink leading-tight">
                  {lang === 'hi'
                    ? 'वंडर सीमेंट एवं अल्ट्राटेक सीमेंट के प्रमाणित डीलर'
                    : 'Authenticated Dealers of Wonder Cement & UltraTech Cement'}
                </h2>
                <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
                  {lang === 'hi'
                    ? 'आवासीय भवनों, आरसीसी स्लैब, कॉलम एवं सिविल प्रोजेक्ट्स के लिए असली वंडर सीमेंट और अल्ट्राटेक सीमेंट के साथ-साथ कैल्शियम एल्युमिनेट, पोर्टलैंड व स्लैग सीमेंट उपलब्ध।'
                    : 'Genuine Wonder Cement and UltraTech Cement dealership supply for residential homes, RCC slabs, columns, and civil works — alongside Calcium Aluminate, Portland, and Slag Cement.'}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-md border-l-4 border-l-brand-red border border-line-subtle bg-canvas space-y-1">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-brand-red">
                    Authorized Dealership
                  </div>
                  <h3 className="font-display font-bold text-lg text-ink">Wonder Cement</h3>
                  <p className="text-xs text-ink-secondary">
                    {lang === 'hi'
                      ? 'भवन एवं स्ट्रक्चरल निर्माण हेतु प्रमाणित आपूर्ति।'
                      : 'Authenticated supply for structural & residential construction.'}
                  </p>
                </div>

                <div className="p-4 rounded-md border-l-4 border-l-brand-yellow border border-line-subtle bg-canvas space-y-1">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-ink-secondary">
                    Authorized Dealership
                  </div>
                  <h3 className="font-display font-bold text-lg text-ink">UltraTech Cement</h3>
                  <p className="text-xs text-ink-secondary">
                    {lang === 'hi'
                      ? 'नींव, बीम, स्लैब एवं चिनाई हेतु प्रमाणित आपूर्ति।'
                      : 'Authenticated supply for foundations, slabs & civil masonry.'}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => openEnquiry({ division: 'cement' })}
                  className="h-10 px-5 rounded-md bg-brand-red hover:bg-brand-redHover text-white font-semibold text-xs sm:text-sm inline-flex items-center gap-2 transition-colors cursor-pointer"
                >
                  <MessageSquare className="w-4 h-4" aria-hidden="true" />
                  <span>{lang === 'hi' ? 'सीमेंट पूछताछ करें' : 'Enquire About Cement'}</span>
                </button>
                <Link
                  to="/cement-dealership"
                  className="h-10 px-5 rounded-md border border-line-strong hover:bg-muted bg-surface text-ink font-semibold text-xs sm:text-sm inline-flex items-center gap-2 transition-colors"
                >
                  <span>{lang === 'hi' ? 'सभी 5 सीमेंट उत्पाद' : 'View All 5 Cement Items'}</span>
                  <ArrowRight className="w-4 h-4 text-brand-red" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* 5. TRANSPORT SERVICES & GRAINS TRADING AGENCY */}
      <section className="bg-surface border-y border-line-subtle py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="space-y-1.5 max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-red">
              {lang === 'hi' ? 'सहयोगी व्यापार विभाग' : 'Allied Business Verticals'}
            </span>
            <h2 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl text-ink">
              {lang === 'hi'
                ? 'मटेरियल ट्रांसपोर्ट सेवाएँ एवं अनाज ट्रेडिंग एजेंसी'
                : 'Material Transport Services & Grains Trading Agency'}
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Reveal>
              <div className="ui-card ui-card-interactive overflow-hidden h-full flex flex-col">
                <div className="aspect-[16/9] bg-muted overflow-hidden">
                  <img
                    src={MEDIA_ASSETS.transportLogistics}
                    alt="Commercial material transport vehicle"
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-brand-red">
                      <Truck className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{lang === 'hi' ? 'ट्रांसपोर्ट विभाग' : 'Transport Division'}</span>
                    </div>
                    <h3 className="font-display font-bold text-xl sm:text-2xl text-ink">
                      {lang === 'hi' ? 'ट्रांसपोर्ट सेवाएँ' : 'Material Transport Services'}
                    </h3>
                    <p className="text-sm text-ink-secondary leading-relaxed">
                      {lang === 'hi'
                        ? 'सीमेंट, सरिया, क्रश्ड स्टोन (गिट्टी) व बल्क निर्माण सामग्री की ढुलाई और साइट अनलोडिंग (डंपर उपलब्धता सहित) हेतु समर्पित सेवा।'
                        : 'Dedicated road transport services for cement, steel, crushed stone, and bulk construction loads, including dumper unloading support.'}
                    </p>
                  </div>
                  <div className="pt-3 border-t border-line-subtle flex items-center justify-between gap-3">
                    <Link
                      to="/transport"
                      className="text-sm font-semibold text-ink hover:text-brand-red inline-flex items-center gap-1.5 transition-colors"
                    >
                      <span>{lang === 'hi' ? 'विभाग विवरण' : 'Division Details'}</span>
                      <ArrowRight className="w-4 h-4 text-brand-red" aria-hidden="true" />
                    </Link>
                    <button
                      type="button"
                      onClick={() => openEnquiry({ division: 'transport' })}
                      className="h-9 px-3.5 rounded-md bg-brand-red hover:bg-brand-redHover text-white font-semibold text-xs cursor-pointer"
                    >
                      {lang === 'hi' ? 'ट्रांसपोर्ट पूछताछ' : 'Enquire Transport'}
                    </button>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal delayMs={70}>
              <div className="ui-card ui-card-interactive overflow-hidden h-full flex flex-col">
                <div className="aspect-[16/9] bg-muted overflow-hidden">
                  <img
                    src={MEDIA_ASSETS.grainsTrading}
                    alt="Agricultural grains trading sacks"
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-700">
                      <Wheat className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{lang === 'hi' ? 'अनाज व्यापार विभाग' : 'Grains Division'}</span>
                    </div>
                    <h3 className="font-display font-bold text-xl sm:text-2xl text-ink">
                      {lang === 'hi' ? 'अनाज ट्रेडिंग एजेंसी' : 'Grains Trading Agency'}
                    </h3>
                    <p className="text-sm text-ink-secondary leading-relaxed">
                      {lang === 'hi'
                        ? 'प्रोप्राइटर आशीर्वाद पाठक के संचालन में कृषि अनाज की खरीद-बिक्री और व्यापार के लिए समर्पित एजेंसी।'
                        : 'Dedicated regional agency operated alongside the building materials firm, dealing and trading in agricultural grains.'}
                    </p>
                  </div>
                  <div className="pt-3 border-t border-line-subtle flex items-center justify-between gap-3">
                    <Link
                      to="/grains-trading"
                      className="text-sm font-semibold text-ink hover:text-brand-red inline-flex items-center gap-1.5 transition-colors"
                    >
                      <span>{lang === 'hi' ? 'एजेंसी विवरण' : 'Agency Details'}</span>
                      <ArrowRight className="w-4 h-4 text-brand-red" aria-hidden="true" />
                    </Link>
                    <button
                      type="button"
                      onClick={() => openEnquiry({ division: 'grains' })}
                      className="h-9 px-3.5 rounded-md bg-brand-yellow hover:bg-brand-yellowDeep text-ink font-semibold text-xs cursor-pointer"
                    >
                      {lang === 'hi' ? 'अनाज पूछताछ' : 'Enquire Grains'}
                    </button>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 6. EMBEDDED STRUCTURED BUSINESS ENQUIRY DESK + LOCATION MAP */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 space-y-12">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left: Consultation Visual + Direct Store Details + Map */}
            <div className="lg:col-span-5 space-y-5">
              <div className="rounded-lg overflow-hidden border border-line-strong bg-muted aspect-[16/10] shadow-card">
                <img
                  src={MEDIA_ASSETS.sitePlanningDesk}
                  alt="Construction planning blueprints and consultation desk"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="ui-card p-6 space-y-4">
                <div className="space-y-1">
                  <span className="text-xs font-bold uppercase tracking-wider text-brand-red">
                    {lang === 'hi' ? 'सत्यापित संपर्क विवरण' : 'Verified Contact & Location'}
                  </span>
                  <h3 className="font-display font-bold text-xl text-ink">
                    {lang === 'hi' ? BUSINESS_INFO.nameHi : BUSINESS_INFO.name}
                  </h3>
                </div>

                <div className="space-y-2.5 text-sm text-ink-secondary">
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

                <div className="pt-2 border-t border-line-subtle flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-mono text-ink-secondary tabular-nums">
                    GSTIN: <strong className="text-ink">{BUSINESS_INFO.gstin}</strong>
                  </span>
                  <a
                    href={BUSINESS_INFO.googleMapsPlaceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-brand-red hover:underline inline-flex items-center gap-1"
                  >
                    <span>Google Maps</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="rounded-lg overflow-hidden border border-line-subtle bg-muted h-[210px]">
                <iframe
                  title="Vansh Pathak Building Material Location Map"
                  src={BUSINESS_INFO.googleMapsEmbedUrl}
                  className="w-full h-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>

            {/* Right: Full Structured Corporate Enquiry Form with 6 Dropdowns */}
            <div className="lg:col-span-7 ui-card p-6 sm:p-8 space-y-5">
              <div className="border-b border-line-subtle pb-4 space-y-1">
                <span className="text-xs font-bold uppercase tracking-wider text-brand-red">
                  {lang === 'hi'
                    ? 'आधिकारिक व्यापारिक पूछताछ डेस्क'
                    : 'Structured Business Enquiry Desk'}
                </span>
                <h2 className="font-display font-bold text-2xl sm:text-3xl text-ink">
                  {lang === 'hi'
                    ? 'विभाग एवं सामग्री चुनकर सीधी पूछताछ भेजें'
                    : 'Request Material Availability, Transport or Agency Consultation'}
                </h2>
                <p className="text-sm text-ink-secondary">
                  {lang === 'hi'
                    ? 'नीचे ड्रॉपडाउन से विभाग, ब्रांड और आवश्यकता चुनें — आपका संदेश प्रोप्राइटर आशीर्वाद पाठक के लिए व्यवस्थित रूप में तैयार हो जाएगा।'
                    : 'Select your division, material brand, scale, and dispatch preference from the dropdowns below to send a structured enquiry directly to Proprietor Ashirwad Pathak.'}
                </p>
              </div>

              <StructuredEnquiryForm idPrefix="home-enq" />
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
