import { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Search,
  Phone,
  MessageSquare,
  X,
  Plus,
  Check,
  ClipboardList,
} from 'lucide-react';
import {
  CATEGORIES,
  PRODUCTS,
  HSN_RECORDS,
  BUSINESS_INFO,
  type CategorySlug,
} from '../data/businessData';
import { CATEGORY_IMAGES } from '../data/mediaAssets';
import { useLanguage } from '../context/LanguageContext';
import { useParchi } from '../context/ParchiContext';
import { Reveal } from '../components/Reveal';

const QUICK_SEARCH_CHIPS = [
  { label: 'Wonder Cement', query: 'wonder' },
  { label: 'UltraTech', query: 'ultratech' },
  { label: 'Sariya / Rods', query: 'sariya' },
  { label: 'Gitti / Stone', query: 'gitti' },
  { label: 'GI Wire', query: 'gi wire' },
  { label: 'Bolts & Nuts', query: 'bolt' },
  { label: 'Steel Screw', query: 'steel screw' },
];

function mapCategoryToEnquiryDivision(slug: CategorySlug): string {
  if (slug === 'cement') return 'cement';
  if (slug === 'round-bars') return 'steel';
  if (slug === 'galvanized-iron-wire' || slug === 'stainless-steel-wire') return 'wires';
  if (slug === 'crushed-stone' || slug === 'pebbles') return 'aggregates';
  return 'fasteners';
}

export function MaterialsPage() {
  const { lang, t } = useLanguage();
  const { items: slipItems, addItem, openDrawer, openEnquiry } = useParchi();
  const [searchParams, setSearchParams] = useSearchParams();

  const rawCategory = searchParams.get('category') || 'all';
  const validCategory =
    rawCategory === 'all' || CATEGORIES.some((c) => c.slug === rawCategory)
      ? (rawCategory as 'all' | CategorySlug)
      : 'all';

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedHsn, setSelectedHsn] = useState<string>('all');
  const [justAddedId, setJustAddedId] = useState<string | null>(null);

  const activeCategoryMeta = useMemo(
    () => CATEGORIES.find((c) => c.slug === validCategory) ?? null,
    [validCategory]
  );

  const activeHsnMeta = useMemo(
    () =>
      activeCategoryMeta
        ? HSN_RECORDS.find((h) => h.code === activeCategoryMeta.hsnCode) ?? null
        : null,
    [activeCategoryMeta]
  );

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((product) => {
      const matchesCat = validCategory === 'all' || product.categorySlug === validCategory;
      if (!matchesCat) return false;

      const matchesHsn = selectedHsn === 'all' || product.hsnCode === selectedHsn;
      if (!matchesHsn) return false;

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
  }, [validCategory, selectedHsn, searchQuery]);

  const handleSelectCategory = (slug: 'all' | CategorySlug) => {
    if (slug === 'all') {
      setSearchParams({});
    } else {
      setSearchParams({ category: slug });
    }
  };

  const handleAddToSlip = (product: (typeof PRODUCTS)[number]) => {
    addItem({
      id: product.id,
      name: product.name,
      hsnCode: product.hsnCode,
      unit: product.defaultUnit,
      allowedUnits: product.allowedUnits,
      quantity: 1,
    });
    setJustAddedId(product.id);
    window.setTimeout(() => {
      setJustAddedId((curr) => (curr === product.id ? null : curr));
    }, 1400);
  };

  return (
    <div className="bg-canvas min-h-screen pb-16">
      {/* Catalog Corporate Header & Structured Filter Controls */}
      <section className="bg-surface border-b border-line-subtle py-8 sm:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="space-y-1.5 max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-wider text-brand-red">
                {lang === 'hi'
                  ? 'उत्पाद निर्देशिका • 9 श्रेणियाँ • 21 उत्पाद'
                  : 'Corporate Product Directory • 9 Categories • 21 Items'}
              </span>
              <h1 className="font-display font-bold text-2xl sm:text-4xl text-ink">
                {lang === 'hi'
                  ? 'निर्माण सामग्री एवं हार्डवेयर कैटलॉग'
                  : 'Building Materials & Hardware Catalog'}
              </h1>
              <p className="text-sm text-ink-secondary">
                {lang === 'hi'
                  ? 'किसी भी उत्पाद पर सीधी व्यापारिक पूछताछ करें या एक साथ कई आइटम अपनी मटेरियल पर्ची में जोड़ें।'
                  : 'Send a structured enquiry for any individual material or shortlist multiple items into your Requirement Slip.'}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => openEnquiry()}
                className="h-10 px-4 rounded-md bg-brand-red hover:bg-brand-redHover text-white font-semibold text-xs sm:text-sm inline-flex items-center gap-2 transition-colors cursor-pointer"
              >
                <MessageSquare className="w-4 h-4" aria-hidden="true" />
                <span>{lang === 'hi' ? 'व्यापारिक पूछताछ' : 'Business Enquiry'}</span>
              </button>

              <button
                type="button"
                onClick={openDrawer}
                className="h-10 px-3.5 rounded-md border border-line-strong hover:bg-muted bg-surface text-ink font-semibold text-xs sm:text-sm inline-flex items-center gap-2 transition-colors cursor-pointer"
              >
                <ClipboardList className="w-4 h-4 text-brand-red" aria-hidden="true" />
                <span>
                  {lang === 'hi' ? 'मटेरियल पर्ची' : 'Requirement Slip'}{' '}
                  {slipItems.length > 0 ? `(${slipItems.length})` : ''}
                </span>
              </button>

              <a
                href={`tel:+91${BUSINESS_INFO.phoneRaw}`}
                className="h-10 px-3.5 rounded-md border border-line-subtle hover:bg-muted bg-canvas text-ink font-mono font-semibold text-xs sm:text-sm inline-flex items-center gap-1.5 transition-colors tabular-nums"
              >
                <Phone className="w-3.5 h-3.5 text-brand-red" aria-hidden="true" />
                <span>{BUSINESS_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>

          {/* Search + Category Dropdown + HSN Dropdown Filter Bar */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
            <div className="md:col-span-6 relative">
              <Search
                className="w-4 h-4 text-ink-tertiary absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={
                  lang === 'hi'
                    ? 'उत्पाद या HSN खोजें (जैसे Wonder Cement, sariya, gitti, screw)...'
                    : 'Search by product name, HSN, or keyword (sariya, gitti, screw)...'
                }
                aria-label="Search building materials"
                className="corp-field pl-10 pr-9"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="h-8 w-8 rounded-md absolute right-1.5 top-1/2 -translate-y-1/2 inline-flex items-center justify-center text-ink-tertiary hover:text-ink cursor-pointer"
                  aria-label="Clear search"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              )}
            </div>

            {/* Category Dropdown */}
            <div className="md:col-span-3">
              <select
                aria-label="Select material category dropdown"
                value={validCategory}
                onChange={(e) => handleSelectCategory(e.target.value as 'all' | CategorySlug)}
                className="corp-field font-medium"
              >
                <option value="all">
                  {lang === 'hi' ? `सभी 9 श्रेणियाँ (${PRODUCTS.length})` : `All 9 Categories (${PRODUCTS.length})`}
                </option>
                {CATEGORIES.map((c) => (
                  <option key={c.slug} value={c.slug}>
                    {t(c.name)} (HSN {c.hsnCode})
                  </option>
                ))}
              </select>
            </div>

            {/* HSN Commodity Dropdown */}
            <div className="md:col-span-3">
              <select
                aria-label="Filter by HSN code"
                value={selectedHsn}
                onChange={(e) => setSelectedHsn(e.target.value)}
                className="corp-field font-mono text-xs sm:text-sm"
              >
                <option value="all">
                  {lang === 'hi' ? 'सभी HSN कोड (5)' : 'All HSN Codes (5)'}
                </option>
                {HSN_RECORDS.map((h) => (
                  <option key={h.code} value={h.code}>
                    HSN {h.code} — {h.shortTitle.en}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Quick Trade-Term Chips */}
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
            <span className="text-xs font-semibold text-ink-tertiary shrink-0 mr-1">
              {lang === 'hi' ? 'त्वरित खोज:' : 'Quick Filter:'}
            </span>
            {QUICK_SEARCH_CHIPS.map((chip) => (
              <button
                key={chip.label}
                type="button"
                onClick={() => {
                  handleSelectCategory('all');
                  setSelectedHsn('all');
                  setSearchQuery(chip.query);
                }}
                className={`shrink-0 h-7 px-2.5 rounded-sm border text-xs font-medium transition-colors cursor-pointer ${
                  searchQuery.toLowerCase() === chip.query
                    ? 'bg-red-50 border-brand-red text-brand-red font-semibold'
                    : 'bg-canvas border-line-subtle text-ink-secondary hover:text-ink'
                }`}
              >
                {chip.label}
              </button>
            ))}
          </div>

          {/* Horizontal Category Tabs */}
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
              className={`shrink-0 h-9 px-3 rounded-md text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                validCategory === 'all'
                  ? 'bg-brand-red text-white font-semibold'
                  : 'bg-muted text-ink-secondary hover:text-ink'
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
                  className={`shrink-0 h-9 px-3 rounded-md text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                    validCategory === cat.slug
                      ? 'bg-brand-red text-white font-semibold'
                      : 'bg-muted text-ink-secondary hover:text-ink'
                  }`}
                >
                  <span>{t(cat.name)}</span>
                  <span className="ml-1.5 font-mono text-[11px] opacity-80 tabular-nums">
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Catalog Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-6">
        {activeCategoryMeta && (
          <div className="ui-card overflow-hidden grid grid-cols-1 md:grid-cols-12 items-center animate-view-enter">
            <div className="md:col-span-4 h-44 md:h-full bg-muted">
              <img
                src={CATEGORY_IMAGES[activeCategoryMeta.slug]}
                alt={t(activeCategoryMeta.name)}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="md:col-span-8 p-6 sm:p-7 space-y-2">
              <div className="flex flex-wrap items-center gap-2 text-xs text-ink-secondary">
                <span className="font-mono font-semibold text-ink tabular-nums">
                  HSN {activeCategoryMeta.hsnCode}
                </span>
                {activeHsnMeta && <span>• {t(activeHsnMeta.shortTitle)}</span>}
              </div>
              <h2 className="font-display font-bold text-xl sm:text-2xl text-ink">
                {t(activeCategoryMeta.name)}
              </h2>
              <p className="text-sm text-ink-secondary leading-relaxed">
                {lang === 'hi'
                  ? activeCategoryMeta.summaryHi
                  : activeCategoryMeta.verbatimSummary}
              </p>
            </div>
          </div>
        )}

        {filteredProducts.length === 0 ? (
          <div className="ui-card p-10 text-center space-y-3">
            <h2 className="font-display font-semibold text-lg text-ink">
              {lang === 'hi' ? 'कोई मिलान उत्पाद नहीं मिला' : 'No Matching Products Found'}
            </h2>
            <p className="text-sm text-ink-secondary">
              {lang === 'hi'
                ? 'कृपया खोज शब्द बदलें या फ़िल्टर रीसेट करें।'
                : 'Try clearing your search or resetting category and HSN filters.'}
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedHsn('all');
                handleSelectCategory('all');
              }}
              className="h-10 px-5 rounded-md bg-brand-red text-white font-semibold text-sm cursor-pointer"
            >
              {lang === 'hi' ? 'फ़िल्टर रीसेट करें' : 'Reset Filters'}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredProducts.map((product, index) => {
              const catMeta = CATEGORIES.find((c) => c.slug === product.categorySlug);
              const existingInSlip = slipItems.find((it) => it.id === product.id);
              const isJustAdded = justAddedId === product.id;

              return (
                <Reveal key={product.id} delayMs={(index % 3) * 40}>
                  <article className="ui-card ui-card-interactive overflow-hidden h-full flex flex-col justify-between">
                    <div>
                      {/* Visual Material Header */}
                      <div className="relative h-36 bg-muted overflow-hidden border-b border-line-subtle">
                        <img
                          src={CATEGORY_IMAGES[product.categorySlug]}
                          alt={product.name.en}
                          loading="lazy"
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between gap-2">
                          <span className="px-2 py-0.5 rounded-sm bg-white/95 border border-line-subtle text-[11px] font-semibold text-ink truncate">
                            {catMeta ? t(catMeta.name) : product.categorySlug}
                          </span>
                          <span className="px-2 py-0.5 rounded-sm bg-white/95 border border-line-subtle font-mono text-[11px] font-semibold text-ink shrink-0 tabular-nums">
                            HSN {product.hsnCode}
                          </span>
                        </div>
                      </div>

                      <div className="p-5 space-y-2.5">
                        <div className="flex flex-wrap items-center gap-2">
                          <h2 className="font-display font-bold text-lg text-ink leading-snug">
                            {t(product.name)}
                          </h2>
                          {product.badge && (
                            <span className="px-2 py-0.5 rounded-sm bg-brand-yellowSoft border border-amber-300 text-ink text-[11px] font-semibold">
                              {t(product.badge)}
                            </span>
                          )}
                        </div>

                        <p className="text-sm text-ink-secondary leading-relaxed">
                          {t(product.description)}
                        </p>
                      </div>
                    </div>

                    {/* Corporate Enquire Primary + Shortlist Secondary */}
                    <div className="px-5 pb-5 pt-3 border-t border-line-subtle flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          openEnquiry({
                            division: mapCategoryToEnquiryDivision(product.categorySlug),
                            productName: product.name.en,
                          })
                        }
                        className="flex-1 h-9 px-3 rounded-md bg-brand-red hover:bg-brand-redHover text-white font-semibold text-xs sm:text-sm inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                      >
                        <MessageSquare className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{lang === 'hi' ? 'पूछताछ करें' : 'Enquire'}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => handleAddToSlip(product)}
                        className={`h-9 px-3 rounded-md border font-semibold text-xs inline-flex items-center justify-center gap-1 transition-colors cursor-pointer shrink-0 ${
                          isJustAdded
                            ? 'bg-emerald-600 border-emerald-600 text-white'
                            : 'bg-surface hover:bg-muted border-line-strong text-ink'
                        }`}
                      >
                        {isJustAdded ? (
                          <>
                            <Check className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>{lang === 'hi' ? 'जुड़ गया' : 'Added'}</span>
                          </>
                        ) : (
                          <>
                            <Plus className="w-3.5 h-3.5 text-brand-red" aria-hidden="true" />
                            <span>
                              {existingInSlip
                                ? `In Slip (${existingInSlip.quantity})`
                                : lang === 'hi'
                                  ? 'पर्ची में जोड़ें'
                                  : 'Add to Slip'}
                            </span>
                          </>
                        )}
                      </button>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
