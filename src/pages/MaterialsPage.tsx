import { useState, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search, MessageSquare, X, Plus, Minus, Check, Calculator } from 'lucide-react';
import {
  CATEGORIES,
  PRODUCTS,
  BUSINESS_INFO,
  buildWhatsAppUrl,
  type CategorySlug,
} from '../data/businessData';
import { CATEGORY_IMAGES, MEDIA_ASSETS } from '../data/mediaAssets';
import { useLanguage } from '../context/LanguageContext';
import { useParchi } from '../context/ParchiContext';

const QUICK_SEARCH_TERMS = [
  { label: 'Wonder', query: 'wonder' },
  { label: 'UltraTech', query: 'ultratech' },
  { label: 'Sariya', query: 'sariya' },
  { label: 'Gitti', query: 'gitti' },
  { label: 'GI Wire', query: 'gi wire' },
  { label: 'Bolts', query: 'bolt' },
  { label: 'Screws', query: 'screw' },
];

export function MaterialsPage() {
  const { lang, t } = useLanguage();
  const { items: slipItems, addItem } = useParchi();
  const [searchParams, setSearchParams] = useSearchParams();

  const rawCategory = searchParams.get('category') || 'all';
  const validCategory =
    rawCategory === 'all' || CATEGORIES.some((c) => c.slug === rawCategory)
      ? (rawCategory as 'all' | CategorySlug)
      : 'all';

  const [searchQuery, setSearchQuery] = useState('');
  const [cardQuantities, setCardQuantities] = useState<Record<string, number>>({});
  const [justAddedId, setJustAddedId] = useState<string | null>(null);

  const activeCategoryMeta = useMemo(
    () => CATEGORIES.find((c) => c.slug === validCategory) ?? null,
    [validCategory]
  );

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((product) => {
      const matchesCat = validCategory === 'all' || product.categorySlug === validCategory;
      if (!matchesCat) return false;

      if (!searchQuery.trim()) return true;
      const q = searchQuery.trim().toLowerCase();
      return (
        product.name.en.toLowerCase().includes(q) ||
        product.name.hi.toLowerCase().includes(q) ||
        product.description.en.toLowerCase().includes(q) ||
        product.hsnCode.includes(q) ||
        product.keywords.some((kw) => kw.toLowerCase().includes(q))
      );
    });
  }, [validCategory, searchQuery]);

  const handleSelectCategory = (slug: 'all' | CategorySlug) => {
    if (slug === 'all') {
      setSearchParams({});
    } else {
      setSearchParams({ category: slug });
    }
  };

  const getQtyForCard = (productId: string, defaultUnit: string) => {
    if (cardQuantities[productId] !== undefined) return cardQuantities[productId];
    return defaultUnit === 'Bags' ? 10 : 1;
  };

  const setQtyForCard = (productId: string, nextQty: number) => {
    setCardQuantities((prev) => ({
      ...prev,
      [productId]: Math.max(1, nextQty),
    }));
  };

  const handleAddToSlip = (product: (typeof PRODUCTS)[number]) => {
    const qty = getQtyForCard(product.id, product.defaultUnit);
    addItem({
      id: product.id,
      name: product.name,
      hsnCode: product.hsnCode,
      unit: product.defaultUnit,
      allowedUnits: product.allowedUnits,
      quantity: qty,
    });
    setJustAddedId(product.id);
    window.setTimeout(() => {
      setJustAddedId((curr) => (curr === product.id ? null : curr));
    }, 1400);
  };

  return (
    <div className="bg-[#f4f4f2] min-h-screen pb-10">
      {/* Compact Full-Bleed Photographic Header + Embedded Search & Filter Bar */}
      <section className="photo-band border-b border-zinc-800">
        <img
          src={
            activeCategoryMeta
              ? CATEGORY_IMAGES[activeCategoryMeta.slug]
              : MEDIA_ASSETS.steelBarsAngles
          }
          alt="Building materials stock yard"
          className="photo-band-img"
        />
        <div className="photo-scrim-banner" aria-hidden="true" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <p className="text-xs font-semibold text-brand-yellow">
                {lang === 'hi'
                  ? '9 सत्यापित श्रेणियाँ · 21 उत्पाद · HSN 2517 / 2523 / 7214 / 7217 / 7318'
                  : '9 Verified Categories · 21 Products · HSN 2517 / 2523 / 7214 / 7217 / 7318'}
              </p>
              <h1 className="font-display font-bold text-2xl sm:text-3xl text-white mt-0.5">
                {activeCategoryMeta
                  ? t(activeCategoryMeta.name)
                  : lang === 'hi'
                    ? 'निर्माण सामग्री कैटलॉग'
                    : 'Building Materials Catalog'}
              </h1>
            </div>

            <Link
              to="/estimator"
              className="h-9 px-3.5 rounded-lg bg-white/15 hover:bg-white/25 border border-white/25 text-white font-semibold text-xs inline-flex items-center gap-1.5 self-start sm:self-auto whitespace-nowrap"
            >
              <Calculator className="w-3.5 h-3.5 text-brand-yellow" aria-hidden="true" />
              <span>{lang === 'hi' ? 'मात्रा एस्टिमेटर' : 'Quantity Estimator'}</span>
            </Link>
          </div>

          {/* Search & Quick Local Trade Terms */}
          <div className="flex flex-col md:flex-row md:items-center gap-2.5">
            <div className="relative flex-1 max-w-md">
              <Search
                className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={
                  lang === 'hi'
                    ? 'खोजें (Wonder, UltraTech, sariya, gitti, screw, HSN)...'
                    : 'Search by product, trade word (sariya, gitti), or HSN...'
                }
                aria-label="Search building materials"
                className="w-full h-10 pl-9 pr-9 rounded-lg bg-white text-sm text-ink placeholder:text-zinc-500 border border-white/20 focus:outline-none focus:ring-2 focus:ring-brand-yellow"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="h-7 w-7 rounded absolute right-1.5 top-1/2 -translate-y-1/2 inline-flex items-center justify-center text-zinc-500 hover:text-ink cursor-pointer"
                  aria-label="Clear search"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              )}
            </div>

            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
              {QUICK_SEARCH_TERMS.map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => {
                    handleSelectCategory('all');
                    setSearchQuery(item.query);
                  }}
                  className={`shrink-0 h-8 px-2.5 rounded-md text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    searchQuery.toLowerCase() === item.query
                      ? 'bg-brand-yellow text-ink'
                      : 'bg-white/15 hover:bg-white/25 text-white'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* Category Filter Strip */}
          <div
            className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pt-1"
            role="tablist"
            aria-label="Filter by material category"
          >
            <button
              type="button"
              role="tab"
              aria-selected={validCategory === 'all'}
              onClick={() => handleSelectCategory('all')}
              className={`shrink-0 h-8 px-3 rounded-md text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                validCategory === 'all'
                  ? 'bg-brand-red text-white'
                  : 'bg-black/40 hover:bg-black/60 text-zinc-200 border border-white/15'
              }`}
            >
              {lang === 'hi' ? `सभी (${PRODUCTS.length})` : `All (${PRODUCTS.length})`}
            </button>

            {CATEGORIES.map((cat) => {
              const count = PRODUCTS.filter((p) => p.categorySlug === cat.slug).length;
              return (
                <button
                  key={cat.slug}
                  type="button"
                  role="tab"
                  aria-selected={validCategory === cat.slug}
                  onClick={() => handleSelectCategory(cat.slug)}
                  className={`shrink-0 h-8 px-3 rounded-md text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    validCategory === cat.slug
                      ? 'bg-brand-red text-white'
                      : 'bg-black/40 hover:bg-black/60 text-zinc-200 border border-white/15'
                  }`}
                >
                  {t(cat.name)}{' '}
                  <span className="font-mono text-[11px] opacity-80 tabular-nums">{count}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Product Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 space-y-4">
        {activeCategoryMeta && (
          <div className="bg-white rounded-xl border border-zinc-200 px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm">
            <p className="text-zinc-700">
              <strong className="text-ink font-mono tabular-nums">
                HSN {activeCategoryMeta.hsnCode}
              </strong>{' '}
              · {lang === 'hi' ? activeCategoryMeta.summaryHi : activeCategoryMeta.verbatimSummary}
            </p>
            <button
              type="button"
              onClick={() => handleSelectCategory('all')}
              className="text-xs font-semibold text-brand-red hover:underline cursor-pointer whitespace-nowrap"
            >
              {lang === 'hi' ? 'सभी श्रेणियाँ दिखाएँ' : 'Show All Categories'}
            </button>
          </div>
        )}

        {filteredProducts.length === 0 ? (
          <div className="ui-card p-8 text-center space-y-3">
            <h2 className="font-display font-bold text-lg text-ink">
              {lang === 'hi' ? 'कोई मिलान उत्पाद नहीं मिला' : 'No Matching Products Found'}
            </h2>
            <p className="text-sm text-zinc-600">
              {lang === 'hi'
                ? 'कृपया खोज शब्द बदलें या सभी श्रेणियाँ चुनें।'
                : 'Try clearing your search or selecting All categories.'}
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                handleSelectCategory('all');
              }}
              className="h-9 px-4 rounded-lg bg-brand-red text-white font-semibold text-xs cursor-pointer"
            >
              {lang === 'hi' ? 'रीसेट करें' : 'Reset Filters'}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredProducts.map((product) => {
              const catMeta = CATEGORIES.find((c) => c.slug === product.categorySlug);
              const existingInSlip = slipItems.find((it) => it.id === product.id);
              const isJustAdded = justAddedId === product.id;
              const qty = getQtyForCard(product.id, product.defaultUnit);

              return (
                <article
                  key={product.id}
                  className="ui-card ui-card-interactive overflow-hidden flex flex-col justify-between"
                >
                  {/* Visual Photo Strip Header */}
                  <div className="relative h-28 bg-zinc-900 overflow-hidden">
                    <img
                      src={CATEGORY_IMAGES[product.categorySlug]}
                      alt={t(product.name)}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                    <div className="photo-scrim-card" aria-hidden="true" />
                    <div className="absolute inset-x-3 bottom-2.5 flex items-end justify-between gap-2 text-white">
                      <div className="min-w-0">
                        <div className="text-[11px] text-zinc-200 truncate">
                          {catMeta ? t(catMeta.name) : product.categorySlug} · HSN {product.hsnCode}
                        </div>
                        <h2 className="font-display font-bold text-base leading-snug truncate">
                          {t(product.name)}
                        </h2>
                      </div>
                      {product.badge && (
                        <span className="text-[10px] font-semibold text-brand-yellow shrink-0 whitespace-nowrap">
                          {t(product.badge)}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Body + Inline Quantity Stepper */}
                  <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                    <p className="text-xs sm:text-[13px] text-zinc-600 leading-relaxed">
                      {t(product.description)}
                    </p>

                    <div className="space-y-2.5 pt-2 border-t border-zinc-100">
                      <div className="flex items-center justify-between gap-2">
                        <div className="inline-flex items-center rounded-md border border-zinc-300 bg-zinc-50">
                          <button
                            type="button"
                            onClick={() => setQtyForCard(product.id, qty - 1)}
                            className="h-8 w-8 inline-flex items-center justify-center text-ink hover:bg-zinc-200/70 rounded-l-md cursor-pointer"
                            aria-label={`Decrease quantity for ${product.name.en}`}
                          >
                            <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                          <span className="px-2.5 font-mono font-bold text-xs text-ink tabular-nums">
                            {qty} {product.defaultUnit}
                          </span>
                          <button
                            type="button"
                            onClick={() => setQtyForCard(product.id, qty + (product.defaultUnit === 'Bags' ? 10 : 1))}
                            className="h-8 w-8 inline-flex items-center justify-center text-ink hover:bg-zinc-200/70 rounded-r-md cursor-pointer"
                            aria-label={`Increase quantity for ${product.name.en}`}
                          >
                            <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                        </div>

                        {existingInSlip && (
                          <span className="text-[11px] font-semibold text-brand-red tabular-nums">
                            {lang === 'hi' ? 'पर्ची में:' : 'In Slip:'} {existingInSlip.quantity}{' '}
                            {existingInSlip.unit}
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleAddToSlip(product)}
                          className={`flex-1 h-9 px-3 rounded-lg font-semibold text-xs inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap ${
                            isJustAdded
                              ? 'bg-emerald-700 text-white'
                              : 'bg-brand-red hover:bg-brand-redHover text-white'
                          }`}
                        >
                          {isJustAdded ? (
                            <>
                              <Check className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>{lang === 'hi' ? 'पर्ची में जुड़ गया' : 'Added to Slip'}</span>
                            </>
                          ) : (
                            <>
                              <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>{lang === 'hi' ? 'पर्ची में जोड़ें' : 'Add to Slip'}</span>
                            </>
                          )}
                        </button>

                        <a
                          href={buildWhatsAppUrl(
                            `Namaste ${BUSINESS_INFO.proprietor} ji (${BUSINESS_INFO.name}), I would like to enquire about ${qty} ${product.defaultUnit} of ${product.name.en} (HSN ${product.hsnCode}).`
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="h-9 w-9 rounded-lg border border-zinc-300 hover:bg-zinc-100 bg-white text-ink inline-flex items-center justify-center shrink-0 transition-colors"
                          aria-label={`WhatsApp enquiry for ${product.name.en}`}
                          title="WhatsApp Enquiry"
                        >
                          <MessageSquare className="w-3.5 h-3.5 text-brand-red" aria-hidden="true" />
                        </a>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
