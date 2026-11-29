import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Phone, MessageSquare, Plus, Check, Calculator, ArrowRight } from 'lucide-react';
import { PRODUCTS, BUSINESS_INFO, buildWhatsAppUrl } from '../data/businessData';
import { MEDIA_ASSETS } from '../data/mediaAssets';
import { useLanguage } from '../context/LanguageContext';
import { useParchi } from '../context/ParchiContext';

type ApplicationFilter = 'all' | 'rcc' | 'masonry' | 'damp-heavy' | 'specialty';

const APPLICATION_FILTERS: Array<{
  id: ApplicationFilter;
  labelEn: string;
  labelHi: string;
  matchIds: string[];
}> = [
  {
    id: 'all',
    labelEn: 'All 5 Cement Products',
    labelHi: 'सभी 5 सीमेंट उत्पाद',
    matchIds: [
      'wonder-cement',
      'ultratech-cement',
      'portland-cement',
      'slag-cement',
      'calcium-aluminate-cement',
    ],
  },
  {
    id: 'rcc',
    labelEn: 'Roof Slab, Columns & Beams',
    labelHi: 'आरसीसी छत, कॉलम व बीम',
    matchIds: ['wonder-cement', 'ultratech-cement', 'portland-cement'],
  },
  {
    id: 'masonry',
    labelEn: 'Brickwork & Plastering',
    labelHi: 'ईंट चिनाई व प्लास्टर',
    matchIds: ['wonder-cement', 'ultratech-cement', 'portland-cement'],
  },
  {
    id: 'damp-heavy',
    labelEn: 'Foundations & Moisture Zones',
    labelHi: 'नींव व नमी वाले क्षेत्र',
    matchIds: ['ultratech-cement', 'wonder-cement', 'slag-cement'],
  },
  {
    id: 'specialty',
    labelEn: 'Specialty / High-Temp Civil',
    labelHi: 'विशेष सिविल कार्य',
    matchIds: ['calcium-aluminate-cement', 'slag-cement'],
  },
];

export function CementDealershipPage() {
  const { lang, t } = useLanguage();
  const { items: slipItems, addItem } = useParchi();
  const [appFilter, setAppFilter] = useState<ApplicationFilter>('all');
  const [addedKey, setAddedKey] = useState<string | null>(null);

  const cementProducts = PRODUCTS.filter((p) => p.categorySlug === 'cement');
  const activeFilter = APPLICATION_FILTERS.find((f) => f.id === appFilter) ?? APPLICATION_FILTERS[0];
  const visibleProducts = cementProducts.filter((p) => activeFilter.matchIds.includes(p.id));

  const handleQuickAdd = (product: (typeof PRODUCTS)[number], bags: number) => {
    addItem({
      id: product.id,
      name: product.name,
      hsnCode: product.hsnCode,
      unit: 'Bags',
      allowedUnits: product.allowedUnits,
      quantity: bags,
    });
    const key = `${product.id}-${bags}`;
    setAddedKey(key);
    window.setTimeout(() => {
      setAddedKey((curr) => (curr === key ? null : curr));
    }, 1400);
  };

  return (
    <div className="bg-[#f4f4f2] pb-10">
      {/* Compact Full-Bleed Cement Warehouse Hero */}
      <section className="photo-band border-b border-zinc-800">
        <img
          src={MEDIA_ASSETS.cementSupply}
          alt="Authorized Wonder Cement and UltraTech Cement stock"
          className="photo-band-img"
        />
        <div className="photo-scrim-banner" aria-hidden="true" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col lg:flex-row lg:items-end justify-between gap-5 text-white">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-semibold text-brand-yellow">
              {lang === 'hi'
                ? 'अधिकृत सीमेंट डीलरशिप · HSN 2523 · GSTIN 09LXRPS7510J1ZG'
                : 'Authorized Cement Dealership · HSN 2523 · GSTIN 09LXRPS7510J1ZG'}
            </p>
            <h1 className="font-display font-bold text-2xl sm:text-4xl leading-tight">
              {lang === 'hi'
                ? 'वंडर सीमेंट एवं अल्ट्राटेक सीमेंट के प्रमाणित डीलर'
                : 'Authenticated Wonder Cement & UltraTech Cement Dealer'}
            </h1>
            <p className="text-xs sm:text-sm text-zinc-200 max-w-xl">
              {lang === 'hi'
                ? 'अपने निर्माण कार्य के अनुसार उपयुक्त सीमेंट चुनें और 1-क्लिक में 10, 25 या 50 बैग मटेरियल पर्ची में जोड़ें।'
                : 'Select your construction application below to filter our 5 verified HSN 2523 cement items and add exact bag lots straight to your Requirement Slip.'}
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5 shrink-0">
            <Link
              to="/estimator"
              className="h-10 px-4 rounded-lg bg-brand-red hover:bg-brand-redHover text-white font-semibold text-xs sm:text-sm inline-flex items-center gap-1.5 whitespace-nowrap"
            >
              <Calculator className="w-4 h-4" aria-hidden="true" />
              <span>{lang === 'hi' ? 'बैग एस्टिमेटर' : 'Bag Estimator'}</span>
            </Link>
            <a
              href={`tel:+91${BUSINESS_INFO.phoneRaw}`}
              className="h-10 px-4 rounded-lg bg-white/15 hover:bg-white/25 border border-white/25 text-white font-mono font-semibold text-xs sm:text-sm inline-flex items-center gap-1.5 whitespace-nowrap tabular-nums"
            >
              <Phone className="w-3.5 h-3.5 text-brand-yellow" aria-hidden="true" />
              <span>{BUSINESS_INFO.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 space-y-6">
        {/* Interactive Application Advisor Filter */}
        <div className="bg-white rounded-xl border border-zinc-200 p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-display font-bold text-sm sm:text-base text-ink">
              {lang === 'hi'
                ? 'काम के अनुसार सही सीमेंट फ़िल्टर करें'
                : 'Filter Cement by Construction Application'}
            </h2>
            <span className="text-xs text-zinc-500 font-mono tabular-nums">
              {visibleProducts.length} / {cementProducts.length} items
            </span>
          </div>

          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Cement application filter">
            {APPLICATION_FILTERS.map((f) => {
              const active = appFilter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setAppFilter(f.id)}
                  className={`h-9 px-3.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-brand-red text-white'
                      : 'bg-zinc-100 hover:bg-zinc-200 text-zinc-700'
                  }`}
                >
                  {lang === 'hi' ? f.labelHi : f.labelEn}
                </button>
              );
            })}
          </div>
        </div>

        {/* 5 Verified Cement Products with Instant Bag Selectors */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {visibleProducts.map((product) => {
            const inSlip = slipItems.find((it) => it.id === product.id);
            const isUltra = product.id === 'ultratech-cement';
            const isWonder = product.id === 'wonder-cement';

            return (
              <div
                key={product.id}
                className="ui-card p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-mono text-zinc-500 tabular-nums">
                      HSN {product.hsnCode}
                    </span>
                    {product.badge && (
                      <span
                        className={`font-semibold text-[11px] ${
                          isUltra ? 'text-amber-800' : 'text-brand-red'
                        }`}
                      >
                        {t(product.badge)}
                      </span>
                    )}
                  </div>

                  <h3 className="font-display font-bold text-lg text-ink">{t(product.name)}</h3>
                  <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed">
                    {t(product.description)}
                  </p>
                </div>

                <div className="space-y-2.5 pt-3 border-t border-zinc-100">
                  <div className="flex items-center justify-between text-[11px] text-zinc-500">
                    <span>{lang === 'hi' ? 'तुरंत पर्ची में जोड़ें:' : 'Quick Add Bags:'}</span>
                    {inSlip && (
                      <span className="font-semibold text-brand-red tabular-nums">
                        {lang === 'hi' ? 'पर्ची में:' : 'In Slip:'} {inSlip.quantity} {inSlip.unit}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-1.5">
                    {[10, 25, 50].map((bags) => {
                      const key = `${product.id}-${bags}`;
                      const done = addedKey === key;
                      return (
                        <button
                          key={bags}
                          type="button"
                          onClick={() => handleQuickAdd(product, bags)}
                          className={`flex-1 h-9 px-2 rounded-lg text-xs font-semibold inline-flex items-center justify-center gap-1 transition-colors cursor-pointer tabular-nums ${
                            done
                              ? 'bg-emerald-700 text-white'
                              : isUltra
                                ? 'bg-brand-yellow hover:bg-brand-yellowDeep text-ink'
                                : isWonder
                                  ? 'bg-brand-red hover:bg-brand-redHover text-white'
                                  : 'bg-zinc-900 hover:bg-zinc-800 text-white'
                          }`}
                        >
                          {done ? (
                            <Check className="w-3.5 h-3.5" aria-hidden="true" />
                          ) : (
                            <Plus className="w-3 h-3" aria-hidden="true" />
                          )}
                          <span>+{bags}</span>
                        </button>
                      );
                    })}

                    <a
                      href={buildWhatsAppUrl(
                        `Namaste ${BUSINESS_INFO.proprietor} ji (${BUSINESS_INFO.name}), I would like to enquire about ${product.name.en} (HSN ${product.hsnCode}).`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="h-9 w-9 rounded-lg border border-zinc-300 hover:bg-zinc-100 text-ink inline-flex items-center justify-center shrink-0"
                      aria-label={`WhatsApp enquiry for ${product.name.en}`}
                    >
                      <MessageSquare className="w-3.5 h-3.5 text-brand-red" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Compact Transport Link Strip */}
        <div className="bg-white rounded-xl border border-zinc-200 px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="font-display font-bold text-base text-ink">
              {lang === 'hi'
                ? 'बड़ी मात्रा में सीमेंट के साथ ट्रांसपोर्ट सुविधा भी उपलब्ध'
                : 'Coordinated Site Transport Available for Bulk Cement Orders'}
            </h3>
            <p className="text-xs text-zinc-600 mt-0.5">
              {BUSINESS_INFO.addressFull} · {BUSINESS_INFO.hoursEn}
            </p>
          </div>
          <Link
            to="/transport"
            className="h-9 px-4 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-white font-semibold text-xs inline-flex items-center gap-1.5 self-start sm:self-auto whitespace-nowrap"
          >
            <span>{lang === 'hi' ? 'ट्रांसपोर्ट लोड प्लानर' : 'Open Transport Planner'}</span>
            <ArrowRight className="w-3.5 h-3.5 text-brand-yellow" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}
