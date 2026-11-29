import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Calculator, ClipboardList, Truck, Plus, Check, ArrowRight, MessageSquare } from 'lucide-react';
import { BUSINESS_INFO, PRODUCTS, buildWhatsAppUrl } from '../data/businessData';
import { useLanguage } from '../context/LanguageContext';
import { useParchi } from '../context/ParchiContext';
import {
  calculateConstructionEstimate,
  calculateTransportLoadPlan,
  type ConstructionStage,
  type CementBrandId,
} from '../utils/calculations';

type WorkbenchTab = 'estimator' | 'quick-add' | 'dispatch';

export function HeroWorkbench() {
  const { lang, t } = useLanguage();
  const { addItem, addItemsBulk, openDrawer, totalItemsCount } = useParchi();

  const [tab, setTab] = useState<WorkbenchTab>('estimator');

  // Tab 1: Quick Estimator state
  const [stage, setStage] = useState<Exclude<ConstructionStage, 'steel-weight'>>('slab');
  const [areaSqFt, setAreaSqFt] = useState<number>(1000);
  const [cementBrand, setCementBrand] = useState<CementBrandId>('wonder-cement');
  const [estAdded, setEstAdded] = useState(false);

  // Tab 2: Quick Product Add state
  const [selectedProductId, setSelectedProductId] = useState<string>('wonder-cement');
  const [quickQty, setQuickQty] = useState<number>(25);
  const [quickAdded, setQuickAdded] = useState(false);

  // Tab 3: TCI-inspired Dispatch Planner state
  const [dispatchBags, setDispatchBags] = useState<number>(50);
  const [dispatchSteelQ, setDispatchSteelQ] = useState<number>(5);
  const [dispatchStone, setDispatchStone] = useState<number>(0);
  const [dispatchSite, setDispatchSite] = useState<string>('');

  const estimate = useMemo(
    () =>
      calculateConstructionEstimate({
        stage,
        areaSqFt,
        cementBrandId: cementBrand,
      }),
    [stage, areaSqFt, cementBrand]
  );

  const selectedProduct = useMemo(
    () => PRODUCTS.find((p) => p.id === selectedProductId) ?? PRODUCTS[0],
    [selectedProductId]
  );

  const loadPlan = useMemo(
    () =>
      calculateTransportLoadPlan({
        cementBags: dispatchBags,
        steelQuintals: dispatchSteelQ,
        stoneLoads: dispatchStone,
        needsDumperUnloading: dispatchStone > 0,
      }),
    [dispatchBags, dispatchSteelQ, dispatchStone]
  );

  const handleAddEstimateToSlip = () => {
    addItemsBulk(
      estimate.rows.map((r) => ({
        id: r.product.id,
        name: r.product.name,
        hsnCode: r.product.hsnCode,
        unit: r.unit,
        allowedUnits: r.product.allowedUnits,
        quantity: r.quantity,
      }))
    );
    setEstAdded(true);
    window.setTimeout(() => setEstAdded(false), 1800);
  };

  const handleQuickProductAdd = () => {
    addItem({
      id: selectedProduct.id,
      name: selectedProduct.name,
      hsnCode: selectedProduct.hsnCode,
      unit: selectedProduct.defaultUnit,
      allowedUnits: selectedProduct.allowedUnits,
      quantity: Math.max(1, quickQty || 1),
    });
    setQuickAdded(true);
    window.setTimeout(() => setQuickAdded(false), 1500);
  };

  const dispatchWhatsAppMsg = [
    `Namaste ${BUSINESS_INFO.proprietor} ji (${BUSINESS_INFO.name} — Transport Desk),`,
    `Dispatch Load Plan (~${loadPlan.totalTons} Tons | Suggested: ${loadPlan.vehicleClassEn}):`,
    dispatchBags > 0 ? `- Cement: ${dispatchBags} Bags` : '',
    dispatchSteelQ > 0 ? `- Steel / Bars: ${dispatchSteelQ} Quintal` : '',
    dispatchStone > 0 ? `- Crushed Stone / Pebbles: ${dispatchStone} Load` : '',
    dispatchSite.trim() ? `- Delivery Site: ${dispatchSite.trim()}` : '',
  ]
    .filter(Boolean)
    .join('\n');

  return (
    <div className="bg-white text-ink rounded-xl shadow-2xl border border-white/20 overflow-hidden">
      {/* Segmented Tool Header (TCI Express / UltraTech utility style) */}
      <div
        className="grid grid-cols-3 bg-zinc-100 border-b border-zinc-200"
        role="tablist"
        aria-label="Quick site tools"
      >
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'estimator'}
          onClick={() => setTab('estimator')}
          className={`h-11 px-2 text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap ${
            tab === 'estimator'
              ? 'bg-white text-brand-red border-b-2 border-brand-red'
              : 'text-zinc-600 hover:text-ink'
          }`}
        >
          <Calculator className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>{lang === 'hi' ? 'एस्टिमेटर' : 'Estimator'}</span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={tab === 'quick-add'}
          onClick={() => setTab('quick-add')}
          className={`h-11 px-2 text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap ${
            tab === 'quick-add'
              ? 'bg-white text-brand-red border-b-2 border-brand-red'
              : 'text-zinc-600 hover:text-ink'
          }`}
        >
          <ClipboardList className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>{lang === 'hi' ? 'तुरंत पर्ची' : 'Quick Slip'}</span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={tab === 'dispatch'}
          onClick={() => setTab('dispatch')}
          className={`h-11 px-2 text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap ${
            tab === 'dispatch'
              ? 'bg-white text-brand-red border-b-2 border-brand-red'
              : 'text-zinc-600 hover:text-ink'
          }`}
        >
          <Truck className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>{lang === 'hi' ? 'लोड ट्रांसपोर्ट' : 'Dispatch'}</span>
        </button>
      </div>

      {/* Tab Body */}
      <div className="p-4 sm:p-5">
        {tab === 'estimator' && (
          <div className="space-y-3.5">
            <div className="grid grid-cols-2 gap-2.5">
              <div>
                <label
                  htmlFor="hero-stage"
                  className="block text-[11px] font-semibold text-zinc-600 mb-1"
                >
                  {lang === 'hi' ? 'कार्य चुनें' : 'Work Stage'}
                </label>
                <select
                  id="hero-stage"
                  value={stage}
                  onChange={(e) =>
                    setStage(e.target.value as Exclude<ConstructionStage, 'steel-weight'>)
                  }
                  className="w-full h-9 px-2.5 rounded-lg border border-zinc-300 bg-zinc-50 text-xs font-semibold text-ink"
                >
                  <option value="slab">{lang === 'hi' ? 'आरसीसी छत (Slab)' : 'RCC Roof Slab'}</option>
                  <option value="brickwork">{lang === 'hi' ? 'ईंट चिनाई' : 'Brick Wall'}</option>
                  <option value="plaster">{lang === 'hi' ? 'दीवार प्लास्टर' : 'Wall Plaster'}</option>
                  <option value="pcc">{lang === 'hi' ? 'पीसीसी फर्श बेस' : 'PCC Floor Base'}</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="hero-area"
                  className="block text-[11px] font-semibold text-zinc-600 mb-1"
                >
                  {lang === 'hi' ? 'क्षेत्रफल (Sq.Ft)' : 'Area (Sq.Ft)'}
                </label>
                <input
                  id="hero-area"
                  type="number"
                  min={50}
                  max={100000}
                  value={areaSqFt}
                  onChange={(e) => setAreaSqFt(Number(e.target.value))}
                  className="w-full h-9 px-2.5 rounded-lg border border-zinc-300 bg-zinc-50 font-mono font-bold text-sm text-ink tabular-nums"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setCementBrand('wonder-cement')}
                className={`h-8 rounded-md text-xs font-semibold border transition-colors cursor-pointer ${
                  cementBrand === 'wonder-cement'
                    ? 'bg-red-50 border-brand-red text-brand-red'
                    : 'bg-zinc-50 border-zinc-200 text-zinc-700 hover:bg-zinc-100'
                }`}
              >
                Wonder Cement
              </button>
              <button
                type="button"
                onClick={() => setCementBrand('ultratech-cement')}
                className={`h-8 rounded-md text-xs font-semibold border transition-colors cursor-pointer ${
                  cementBrand === 'ultratech-cement'
                    ? 'bg-amber-50 border-brand-yellowDeep text-ink'
                    : 'bg-zinc-50 border-zinc-200 text-zinc-700 hover:bg-zinc-100'
                }`}
              >
                UltraTech Cement
              </button>
            </div>

            {/* Live Compact Output Grid */}
            <div className="grid grid-cols-2 gap-2 bg-zinc-50 p-2.5 rounded-lg border border-zinc-200">
              {estimate.rows.map((row) => (
                <div key={row.product.id} className="bg-white px-2.5 py-2 rounded border border-zinc-200/80">
                  <div className="text-[11px] text-zinc-500 truncate">
                    {lang === 'hi' ? row.product.name.hi : row.product.name.en}
                  </div>
                  <div className="font-mono font-bold text-sm text-brand-red tabular-nums mt-0.5">
                    {row.quantity}{' '}
                    <span className="text-[11px] font-sans font-semibold text-zinc-700">
                      {row.unit}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleAddEstimateToSlip}
                className={`flex-1 h-10 px-3 rounded-lg font-semibold text-xs inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap ${
                  estAdded
                    ? 'bg-emerald-700 text-white'
                    : 'bg-brand-red hover:bg-brand-redHover text-white'
                }`}
              >
                {estAdded ? (
                  <>
                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{lang === 'hi' ? 'पर्ची में जुड़ गया' : 'Added to Slip'}</span>
                  </>
                ) : (
                  <>
                    <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{lang === 'hi' ? 'सभी पर्ची में जोड़ें' : 'Add All to Slip'}</span>
                  </>
                )}
              </button>

              <Link
                to="/estimator"
                className="h-10 px-3 rounded-lg border border-zinc-300 hover:bg-zinc-100 text-ink font-semibold text-xs inline-flex items-center gap-1 whitespace-nowrap"
              >
                <span>{lang === 'hi' ? 'पूर्ण टूल' : 'Full Tool'}</span>
                <ArrowRight className="w-3.5 h-3.5 text-brand-red" aria-hidden="true" />
              </Link>
            </div>
          </div>
        )}

        {tab === 'quick-add' && (
          <div className="space-y-3.5">
            <div>
              <label
                htmlFor="hero-product-select"
                className="block text-[11px] font-semibold text-zinc-600 mb-1"
              >
                {lang === 'hi' ? '21 उत्पादों में से चुनें' : 'Select from 21 Verified Materials'}
              </label>
              <select
                id="hero-product-select"
                value={selectedProductId}
                onChange={(e) => setSelectedProductId(e.target.value)}
                className="w-full h-9 px-2.5 rounded-lg border border-zinc-300 bg-zinc-50 text-xs font-semibold text-ink"
              >
                {PRODUCTS.map((p) => (
                  <option key={p.id} value={p.id}>
                    {t(p.name)} (HSN {p.hsnCode})
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <div>
                <label
                  htmlFor="hero-qty-input"
                  className="block text-[11px] font-semibold text-zinc-600 mb-1"
                >
                  {lang === 'hi' ? 'मात्रा' : 'Quantity'} ({selectedProduct.defaultUnit})
                </label>
                <input
                  id="hero-qty-input"
                  type="number"
                  min={1}
                  value={quickQty}
                  onChange={(e) => setQuickQty(Math.max(1, Number(e.target.value)))}
                  className="w-full h-9 px-2.5 rounded-lg border border-zinc-300 bg-zinc-50 font-mono font-bold text-sm text-ink tabular-nums"
                />
              </div>
              <div className="flex items-end gap-1">
                {[10, 25, 50].map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setQuickQty(preset)}
                    className={`flex-1 h-9 rounded-lg border font-mono text-xs font-semibold cursor-pointer tabular-nums ${
                      quickQty === preset
                        ? 'bg-brand-yellowSoft border-brand-yellow text-ink'
                        : 'bg-zinc-50 border-zinc-200 text-zinc-600 hover:bg-zinc-100'
                    }`}
                  >
                    {preset}
                  </button>
                ))}
              </div>
            </div>

            <div className="p-2.5 rounded-lg bg-zinc-50 border border-zinc-200 text-xs text-zinc-600 leading-snug">
              <strong className="text-ink">{t(selectedProduct.name)}</strong> · HSN{' '}
              <span className="font-mono tabular-nums">{selectedProduct.hsnCode}</span> —{' '}
              {t(selectedProduct.description)}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleQuickProductAdd}
                className={`flex-1 h-10 px-3 rounded-lg font-semibold text-xs inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap ${
                  quickAdded
                    ? 'bg-emerald-700 text-white'
                    : 'bg-brand-red hover:bg-brand-redHover text-white'
                }`}
              >
                {quickAdded ? (
                  <>
                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{lang === 'hi' ? 'जुड़ गया' : 'Added to Slip'}</span>
                  </>
                ) : (
                  <>
                    <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>
                      {lang === 'hi'
                        ? `+${quickQty} पर्ची में जोड़ें`
                        : `Add ${quickQty} ${selectedProduct.defaultUnit}`}
                    </span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={openDrawer}
                className="h-10 px-3 rounded-lg border border-zinc-300 hover:bg-zinc-100 text-ink font-semibold text-xs inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
              >
                <span>
                  {lang === 'hi' ? 'पर्ची' : 'Slip'} ({totalItemsCount})
                </span>
              </button>
            </div>
          </div>
        )}

        {tab === 'dispatch' && (
          <div className="space-y-3">
            <div className="grid grid-cols-3 gap-2">
              <div>
                <label
                  htmlFor="hero-disp-bags"
                  className="block text-[11px] font-semibold text-zinc-600 mb-1"
                >
                  {lang === 'hi' ? 'सीमेंट बैग' : 'Cement Bags'}
                </label>
                <input
                  id="hero-disp-bags"
                  type="number"
                  min={0}
                  value={dispatchBags}
                  onChange={(e) => setDispatchBags(Math.max(0, Number(e.target.value)))}
                  className="w-full h-9 px-2 rounded-lg border border-zinc-300 bg-zinc-50 font-mono font-bold text-xs text-ink tabular-nums"
                />
              </div>
              <div>
                <label
                  htmlFor="hero-disp-steel"
                  className="block text-[11px] font-semibold text-zinc-600 mb-1"
                >
                  {lang === 'hi' ? 'सरिया (क्विंटल)' : 'Steel (Qtl)'}
                </label>
                <input
                  id="hero-disp-steel"
                  type="number"
                  min={0}
                  value={dispatchSteelQ}
                  onChange={(e) => setDispatchSteelQ(Math.max(0, Number(e.target.value)))}
                  className="w-full h-9 px-2 rounded-lg border border-zinc-300 bg-zinc-50 font-mono font-bold text-xs text-ink tabular-nums"
                />
              </div>
              <div>
                <label
                  htmlFor="hero-disp-stone"
                  className="block text-[11px] font-semibold text-zinc-600 mb-1"
                >
                  {lang === 'hi' ? 'गिट्टी लोड' : 'Stone Loads'}
                </label>
                <input
                  id="hero-disp-stone"
                  type="number"
                  min={0}
                  value={dispatchStone}
                  onChange={(e) => setDispatchStone(Math.max(0, Number(e.target.value)))}
                  className="w-full h-9 px-2 rounded-lg border border-zinc-300 bg-zinc-50 font-mono font-bold text-xs text-ink tabular-nums"
                />
              </div>
            </div>

            <input
              type="text"
              value={dispatchSite}
              onChange={(e) => setDispatchSite(e.target.value)}
              placeholder={
                lang === 'hi'
                  ? 'साइट / गाँव का नाम (जैसे सहसवान, पड़रिया)'
                  : 'Delivery village / site (e.g. Sahaswan, Padariya)'
              }
              aria-label="Delivery site or village"
              className="w-full h-9 px-3 rounded-lg border border-zinc-300 bg-zinc-50 text-xs text-ink"
            />

            <div className="p-2.5 rounded-lg bg-zinc-900 text-white flex items-center justify-between gap-2">
              <div className="min-w-0">
                <div className="text-[11px] text-zinc-400">
                  {lang === 'hi' ? 'उपयुक्त वाहन सुझाव' : 'Suggested Vehicle'}
                </div>
                <div className="font-display font-semibold text-xs text-brand-yellow truncate">
                  {lang === 'hi' ? loadPlan.vehicleClassHi : loadPlan.vehicleClassEn}
                </div>
              </div>
              <div className="text-right shrink-0">
                <div className="font-mono font-bold text-sm text-white tabular-nums">
                  {loadPlan.totalTons} T
                </div>
                <div className="text-[10px] text-zinc-400 tabular-nums">{loadPlan.totalKg} kg</div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <a
                href={buildWhatsAppUrl(dispatchWhatsAppMsg)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 h-10 px-3 rounded-lg bg-brand-red hover:bg-brand-redHover text-white font-semibold text-xs inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap"
              >
                <MessageSquare className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{lang === 'hi' ? 'व्हाट्सएप डिस्पैच' : 'Book on WhatsApp'}</span>
              </a>
              <Link
                to="/transport"
                className="h-10 px-3 rounded-lg border border-zinc-300 hover:bg-zinc-100 text-ink font-semibold text-xs inline-flex items-center gap-1 whitespace-nowrap"
              >
                <span>{lang === 'hi' ? 'लोड प्लानर' : 'Planner'}</span>
                <ArrowRight className="w-3.5 h-3.5 text-brand-red" aria-hidden="true" />
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
