import { useState, useMemo } from 'react';
import { Calculator, Plus, Check, MessageSquare, Info, ClipboardList } from 'lucide-react';
import { BUSINESS_INFO, PRODUCTS, buildWhatsAppUrl } from '../data/businessData';
import { MEDIA_ASSETS } from '../data/mediaAssets';
import { useLanguage } from '../context/LanguageContext';
import { useParchi } from '../context/ParchiContext';

type WorkStage = 'slab' | 'brickwork' | 'plaster' | 'pcc';

const AREA_PRESETS = [500, 1000, 1500, 2000];

export function EstimatorPage() {
  const { lang } = useLanguage();
  const { addItem, openDrawer, totalItemsCount } = useParchi();

  const [stage, setStage] = useState<WorkStage>('slab');
  const [areaSqFt, setAreaSqFt] = useState<number>(1000);
  const [cementBrandId, setCementBrandId] = useState<
    'wonder-cement' | 'ultratech-cement' | 'portland-cement' | 'slag-cement'
  >('wonder-cement');
  const [addedFeedback, setAddedFeedback] = useState(false);

  const safeArea = Math.max(50, Math.min(100000, Number.isFinite(areaSqFt) ? areaSqFt : 1000));

  const estimate = useMemo(() => {
    const cementProduct = PRODUCTS.find((p) => p.id === cementBrandId) ?? PRODUCTS[0];
    const rodsProduct = PRODUCTS.find((p) => p.id === 'iron-rods')!;
    const wireProduct = PRODUCTS.find((p) => p.id === 'iron-wire')!;
    const stoneProduct = PRODUCTS.find((p) => p.id === 'crushed-stone-item')!;

    if (stage === 'slab') {
      const bags = Math.max(1, Math.ceil(safeArea * 0.085));
      const steelKg = Math.max(10, Math.ceil(safeArea * 0.9));
      const bindingWireKg = Math.max(1, Math.ceil(steelKg * 0.01));
      const aggregateCuFt = Math.max(10, Math.ceil(safeArea * 0.36));
      return {
        stageTitleEn: 'RCC Roof Slab (Standard 5-inch Reference)',
        stageTitleHi: 'आरसीसी छत ढलाई (मानक संदर्भ अनुमान)',
        rows: [
          { product: cementProduct, quantity: bags, unit: 'Bags' },
          { product: rodsProduct, quantity: steelKg, unit: 'Kg' },
          { product: wireProduct, quantity: bindingWireKg, unit: 'Kg' },
          { product: stoneProduct, quantity: aggregateCuFt, unit: 'Cu.Ft' },
        ],
      };
    }

    if (stage === 'brickwork') {
      const bags = Math.max(1, Math.ceil(safeArea * 0.055));
      return {
        stageTitleEn: 'Brickwork Masonry (9-inch Wall Reference)',
        stageTitleHi: 'ईंट चिनाई कार्य (9-इंच दीवार संदर्भ)',
        rows: [{ product: cementProduct, quantity: bags, unit: 'Bags' }],
      };
    }

    if (stage === 'plaster') {
      const bags = Math.max(1, Math.ceil(safeArea * 0.018));
      return {
        stageTitleEn: 'Internal / External Wall Plaster (12–15 mm Reference)',
        stageTitleHi: 'दीवार प्लास्टर कार्य (मानक संदर्भ अनुमान)',
        rows: [{ product: cementProduct, quantity: bags, unit: 'Bags' }],
      };
    }

    const bags = Math.max(1, Math.ceil(safeArea * 0.045));
    const aggregateCuFt = Math.max(10, Math.ceil(safeArea * 0.28));
    return {
      stageTitleEn: 'PCC Floor Base (4-inch Reference)',
      stageTitleHi: 'पीसीसी फर्श बेस (मानक संदर्भ अनुमान)',
      rows: [
        { product: cementProduct, quantity: bags, unit: 'Bags' },
        { product: stoneProduct, quantity: aggregateCuFt, unit: 'Cu.Ft' },
      ],
    };
  }, [stage, safeArea, cementBrandId]);

  const handleAddEstimateToSlip = () => {
    for (const row of estimate.rows) {
      addItem({
        id: row.product.id,
        name: row.product.name,
        hsnCode: row.product.hsnCode,
        unit: row.unit,
        allowedUnits: row.product.allowedUnits,
        quantity: row.quantity,
      });
    }
    setAddedFeedback(true);
    window.setTimeout(() => setAddedFeedback(false), 1800);
  };

  const whatsappSummary = () => {
    const lines = [
      `Namaste ${BUSINESS_INFO.proprietor} ji (${BUSINESS_INFO.name}),`,
      `Estimated Material Requirement (${estimate.stageTitleEn} — ${safeArea} sq.ft):`,
      ...estimate.rows.map(
        (r, i) => `${i + 1}. ${r.product.name.en} — ${r.quantity} ${r.unit}`
      ),
    ];
    return lines.join('\n');
  };

  return (
    <div className="bg-canvas pb-16">
      <section className="bg-surface border-b border-line-subtle py-10 sm:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-2.5">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-red">
              <Calculator className="w-4 h-4" aria-hidden="true" />
              <span>
                {lang === 'hi'
                  ? 'सिविल मटेरियल क्वांटिटी प्लानर'
                  : 'Zero-Price Civil Quantity Planner'}
              </span>
            </div>
            <h1 className="font-display font-bold text-3xl sm:text-4xl text-ink">
              {lang === 'hi'
                ? 'निर्माण सामग्री मात्रा एस्टिमेटर'
                : 'Construction Quantity Estimator'}
            </h1>
            <p className="text-sm sm:text-base text-ink-secondary max-w-2xl">
              {lang === 'hi'
                ? 'निर्माण चरण, सीमेंट ब्रांड और क्षेत्रफल (Sq.Ft) चुनकर आवश्यक सामग्री की अनुमानित भौतिक मात्रा देखें।'
                : 'Select your construction stage, preferred cement option, and area (Sq.Ft) to calculate standard physical material quantities.'}
            </p>
            <div className="pt-1">
              <button
                type="button"
                onClick={openDrawer}
                className="h-10 px-4 rounded-md border border-line-strong hover:bg-muted bg-canvas text-ink font-semibold text-xs sm:text-sm inline-flex items-center gap-2 cursor-pointer"
              >
                <ClipboardList className="w-4 h-4 text-brand-red" aria-hidden="true" />
                <span>
                  {lang === 'hi' ? 'मटेरियल पर्ची खोलें' : 'Open Requirement Slip'}{' '}
                  {totalItemsCount > 0 ? `(${totalItemsCount})` : ''}
                </span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-4">
            <div className="rounded-lg overflow-hidden border border-line-strong aspect-[16/10] bg-muted shadow-card">
              <img
                src={MEDIA_ASSETS.sitePlanningDesk}
                alt="Civil engineering plans and measuring tools"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Controls With Structured Dropdowns */}
        <div className="lg:col-span-6 ui-card p-6 sm:p-8 space-y-6">
          <div>
            <label
              htmlFor="estimator-stage-select"
              className="block text-xs font-bold uppercase tracking-wider text-ink-secondary mb-2"
            >
              {lang === 'hi' ? '1. निर्माण चरण चुनें' : '1. Construction Stage'}
            </label>
            <select
              id="estimator-stage-select"
              value={stage}
              onChange={(e) => setStage(e.target.value as WorkStage)}
              className="corp-field font-semibold"
            >
              <option value="slab">
                {lang === 'hi'
                  ? 'आरसीसी छत ढलाई (RCC Roof Slab — 5 inch)'
                  : 'RCC Roof Slab (Standard 5-inch Reference)'}
              </option>
              <option value="brickwork">
                {lang === 'hi'
                  ? 'ईंट चिनाई कार्य (Brickwork Wall — 9 inch)'
                  : 'Brickwork Masonry (9-inch Wall Reference)'}
              </option>
              <option value="plaster">
                {lang === 'hi'
                  ? 'दीवार प्लास्टर (Wall Plaster — 12–15 mm)'
                  : 'Internal / External Wall Plaster (12–15 mm)'}
              </option>
              <option value="pcc">
                {lang === 'hi'
                  ? 'पीसीसी फर्श बेस (PCC Floor Base — 4 inch)'
                  : 'PCC Floor Base (4-inch Reference)'}
              </option>
            </select>
          </div>

          <div className="space-y-2.5">
            <label
              htmlFor="estimator-area"
              className="block text-xs font-bold uppercase tracking-wider text-ink-secondary"
            >
              {lang === 'hi' ? '2. क्षेत्रफल (वर्ग फुट / Sq.Ft)' : '2. Area in Square Feet (Sq.Ft)'}
            </label>
            <input
              id="estimator-area"
              type="number"
              min={50}
              max={100000}
              value={areaSqFt}
              onChange={(e) => setAreaSqFt(Number(e.target.value))}
              className="corp-field h-12 font-mono font-bold text-lg tabular-nums"
            />
            <div className="flex flex-wrap gap-2">
              {AREA_PRESETS.map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setAreaSqFt(preset)}
                  className={`h-8 px-3 rounded-md border font-mono text-xs font-semibold cursor-pointer tabular-nums ${
                    areaSqFt === preset
                      ? 'bg-brand-yellowSoft border-amber-400 text-ink'
                      : 'bg-surface border-line-subtle text-ink-secondary hover:text-ink'
                  }`}
                >
                  {preset} sq.ft
                </button>
              ))}
            </div>
          </div>

          <div>
            <label
              htmlFor="estimator-cement-select"
              className="block text-xs font-bold uppercase tracking-wider text-ink-secondary mb-2"
            >
              {lang === 'hi' ? '3. सीमेंट विकल्प चुनें' : '3. Preferred Cement Option (HSN 2523)'}
            </label>
            <select
              id="estimator-cement-select"
              value={cementBrandId}
              onChange={(e) =>
                setCementBrandId(
                  e.target.value as
                    | 'wonder-cement'
                    | 'ultratech-cement'
                    | 'portland-cement'
                    | 'slag-cement'
                )
              }
              className="corp-field font-semibold"
            >
              <option value="wonder-cement">Wonder Cement (Authorized Dealership)</option>
              <option value="ultratech-cement">UltraTech Cement (Authorized Dealership)</option>
              <option value="portland-cement">Portland Cement</option>
              <option value="slag-cement">Slag Cement</option>
            </select>
          </div>
        </div>

        {/* Right Output */}
        <div className="lg:col-span-6 ui-card p-6 sm:p-8 space-y-6">
          <div className="space-y-1 border-b border-line-subtle pb-4">
            <span className="font-mono text-xs text-brand-red font-bold tabular-nums">
              {safeArea} Sq.Ft
            </span>
            <h2 className="font-display font-bold text-xl sm:text-2xl text-ink">
              {lang === 'hi' ? estimate.stageTitleHi : estimate.stageTitleEn}
            </h2>
          </div>

          <div className="space-y-3">
            {estimate.rows.map((row) => (
              <div
                key={row.product.id}
                className="p-4 rounded-md border border-line-subtle bg-canvas flex items-center justify-between gap-4"
              >
                <div>
                  <div className="font-display font-bold text-base text-ink">
                    {lang === 'hi' ? row.product.name.hi : row.product.name.en}
                  </div>
                  <div className="font-mono text-xs text-ink-tertiary tabular-nums">
                    HSN {row.product.hsnCode}
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <div className="font-mono font-bold text-xl text-brand-red tabular-nums">
                    {row.quantity}
                  </div>
                  <div className="text-xs font-semibold text-ink-secondary">{row.unit}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="p-3.5 rounded-md bg-muted border border-line-subtle flex items-start gap-2.5 text-xs text-ink-secondary">
            <Info className="w-4 h-4 text-brand-red shrink-0 mt-0.5" aria-hidden="true" />
            <span>
              {lang === 'hi'
                ? 'नोट: यह मानक सिविल इंजीनियरिंग संदर्भ अनुपात पर आधारित अनुमानित भौतिक मात्रा है। अंतिम मात्रा साइट ड्राइंग व इंजीनियर के अनुसार सुनिश्चित करें।'
                : 'Note: Quantities shown are standard civil reference estimates (zero prices). Confirm exact site requirements with your engineer or mason.'}
            </span>
          </div>

          <div className="space-y-2.5 pt-1">
            <button
              type="button"
              onClick={handleAddEstimateToSlip}
              className={`h-11 w-full rounded-md font-semibold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                addedFeedback
                  ? 'bg-emerald-600 text-white'
                  : 'bg-brand-red hover:bg-brand-redHover text-white'
              }`}
            >
              {addedFeedback ? (
                <>
                  <Check className="w-4 h-4" aria-hidden="true" />
                  <span>
                    {lang === 'hi'
                      ? 'सभी आइटम पर्ची में जुड़ गए!'
                      : 'Added Estimated Items to Requirement Slip!'}
                  </span>
                </>
              ) : (
                <>
                  <Plus className="w-4 h-4" aria-hidden="true" />
                  <span>
                    {lang === 'hi'
                      ? 'सभी आइटम मटेरियल पर्ची में जोड़ें'
                      : 'Add All Estimated Items to Requirement Slip'}
                  </span>
                </>
              )}
            </button>

            <a
              href={buildWhatsAppUrl(whatsappSummary())}
              target="_blank"
              rel="noopener noreferrer"
              className="h-11 w-full rounded-md bg-brand-yellow hover:bg-brand-yellowDeep text-ink font-semibold text-sm flex items-center justify-center gap-2 transition-colors"
            >
              <MessageSquare className="w-4 h-4" aria-hidden="true" />
              <span>
                {lang === 'hi'
                  ? 'सीधे व्हाट्सएप पर अनुमान भेजें'
                  : 'Send Estimate Directly on WhatsApp'}
              </span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
