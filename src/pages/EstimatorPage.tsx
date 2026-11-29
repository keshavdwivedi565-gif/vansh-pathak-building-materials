import { useState, useMemo } from 'react';
import { Plus, Check, MessageSquare, ClipboardList } from 'lucide-react';
import { buildWhatsAppUrl } from '../data/businessData';
import { MEDIA_ASSETS } from '../data/mediaAssets';
import { useLanguage } from '../context/LanguageContext';
import { useParchi } from '../context/ParchiContext';
import {
  calculateConstructionEstimate,
  formatWhatsAppEstimate,
  type ConstructionStage,
  type CementBrandId,
  type SlabThicknessInch,
  type WallThicknessInch,
  type PlasterThicknessMm,
  type PccThicknessInch,
  type SteelDiameterMm,
} from '../utils/calculations';

const AREA_PRESETS = [500, 1000, 1500, 2000];
const BAR_PRESETS = [25, 50, 100, 200];

const STAGES: Array<{ id: ConstructionStage; en: string; hi: string }> = [
  { id: 'slab', en: 'RCC Roof Slab', hi: 'आरसीसी छत' },
  { id: 'brickwork', en: 'Brick Wall', hi: 'ईंट चिनाई' },
  { id: 'plaster', en: 'Wall Plaster', hi: 'दीवार प्लास्टर' },
  { id: 'pcc', en: 'PCC Base', hi: 'पीसीसी बेस' },
  { id: 'steel-weight', en: 'Steel Bar Weight', hi: 'सरिया वजन (D²/162)' },
];

export function EstimatorPage() {
  const { lang } = useLanguage();
  const { addItemsBulk, openDrawer, totalItemsCount } = useParchi();

  const [stage, setStage] = useState<ConstructionStage>('slab');
  const [areaSqFt, setAreaSqFt] = useState<number>(1000);
  const [cementBrandId, setCementBrandId] = useState<CementBrandId>('wonder-cement');
  const [slabThickness, setSlabThickness] = useState<SlabThicknessInch>(5);
  const [wallThickness, setWallThickness] = useState<WallThicknessInch>(9);
  const [plasterThickness, setPlasterThickness] = useState<PlasterThicknessMm>(15);
  const [pccThickness, setPccThickness] = useState<PccThicknessInch>(4);
  const [steelDiameterMm, setSteelDiameterMm] = useState<SteelDiameterMm>(12);
  const [steelBarCount, setSteelBarCount] = useState<number>(50);
  const [addedFeedback, setAddedFeedback] = useState(false);

  const estimate = useMemo(
    () =>
      calculateConstructionEstimate({
        stage,
        areaSqFt,
        cementBrandId,
        slabThickness,
        wallThickness,
        plasterThickness,
        pccThickness,
        steelDiameterMm,
        steelBarCount,
      }),
    [
      stage,
      areaSqFt,
      cementBrandId,
      slabThickness,
      wallThickness,
      plasterThickness,
      pccThickness,
      steelDiameterMm,
      steelBarCount,
    ]
  );

  const handleAddEstimateToSlip = () => {
    addItemsBulk(
      estimate.rows.map((row) => ({
        id: row.product.id,
        name: row.product.name,
        hsnCode: row.product.hsnCode,
        unit: row.unit,
        allowedUnits: row.product.allowedUnits,
        quantity: row.quantity,
      }))
    );
    setAddedFeedback(true);
    window.setTimeout(() => setAddedFeedback(false), 1800);
  };

  return (
    <div className="bg-[#f4f4f2] pb-10">
      {/* Compact Photographic Banner */}
      <section className="photo-band border-b border-zinc-800">
        <img
          src={MEDIA_ASSETS.heroStructural}
          alt="RCC construction structural work"
          className="photo-band-img"
        />
        <div className="photo-scrim-banner" aria-hidden="true" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-7 flex flex-col sm:flex-row sm:items-end justify-between gap-4 text-white">
          <div className="space-y-1 max-w-2xl">
            <p className="text-xs font-semibold text-brand-yellow">
              {lang === 'hi'
                ? 'सिविल क्वांटिटी एवं सरिया वजन कैलकुलेटर (बिना मूल्य)'
                : 'Zero-Price Civil Quantity & Steel Weight Calculator'}
            </p>
            <h1 className="font-display font-bold text-2xl sm:text-3xl">
              {lang === 'hi' ? 'निर्माण सामग्री मात्रा एस्टिमेटर' : 'Construction Quantity Estimator'}
            </h1>
          </div>

          <button
            type="button"
            onClick={openDrawer}
            className="h-10 px-4 rounded-lg bg-white/15 hover:bg-white/25 border border-white/25 text-white font-semibold text-xs sm:text-sm inline-flex items-center gap-2 self-start sm:self-auto cursor-pointer whitespace-nowrap"
          >
            <ClipboardList className="w-4 h-4 text-brand-yellow" aria-hidden="true" />
            <span>
              {lang === 'hi' ? 'मटेरियल पर्ची' : 'Requirement Slip'}
              {totalItemsCount > 0 ? ` (${totalItemsCount})` : ''}
            </span>
          </button>
        </div>
      </section>

      {/* Compact Two-Column Workbench */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Left Inputs */}
        <div className="lg:col-span-6 ui-card p-5 sm:p-6 space-y-5">
          {/* 5 Construction Calculators */}
          <div className="space-y-2">
            <span className="block text-xs font-semibold text-zinc-600">
              {lang === 'hi' ? '1. गणना प्रकार चुनें' : '1. Select Calculation Mode'}
            </span>
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Calculator mode">
              {STAGES.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={stage === item.id}
                  onClick={() => setStage(item.id)}
                  className={`h-9 px-3 rounded-lg border text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    stage === item.id
                      ? 'bg-brand-red border-brand-red text-white'
                      : 'bg-zinc-50 border-zinc-200 hover:bg-zinc-100 text-ink'
                  }`}
                >
                  {lang === 'hi' ? item.hi : item.en}
                </button>
              ))}
            </div>
          </div>

          {stage === 'steel-weight' ? (
            <>
              <div className="space-y-2">
                <span className="block text-xs font-semibold text-zinc-600">
                  {lang === 'hi' ? '2. सरिया व्यास (Diameter mm)' : '2. Rod Diameter (mm)'}
                </span>
                <div className="grid grid-cols-5 gap-2">
                  {([8, 10, 12, 16, 20] as const).map((dia) => (
                    <button
                      key={dia}
                      type="button"
                      onClick={() => setSteelDiameterMm(dia)}
                      className={`h-10 rounded-lg border font-mono text-xs font-bold cursor-pointer tabular-nums ${
                        steelDiameterMm === dia
                          ? 'bg-zinc-900 border-zinc-900 text-brand-yellow'
                          : 'bg-zinc-50 border-zinc-200 text-ink hover:bg-zinc-100'
                      }`}
                    >
                      {dia}mm
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="steel-bar-count"
                  className="block text-xs font-semibold text-zinc-600"
                >
                  {lang === 'hi'
                    ? '3. सरिया की संख्या (मानक 12 मीटर / 40 फुट लंबाई)'
                    : '3. Number of Standard 12m (40 ft) Bars'}
                </label>
                <input
                  id="steel-bar-count"
                  type="number"
                  min={1}
                  max={5000}
                  value={steelBarCount}
                  onChange={(e) => setSteelBarCount(Number(e.target.value))}
                  className="w-full h-11 px-3.5 rounded-lg border border-zinc-300 bg-zinc-50 font-mono font-bold text-base text-ink tabular-nums"
                />
                <div className="flex flex-wrap gap-1.5">
                  {BAR_PRESETS.map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setSteelBarCount(preset)}
                      className={`h-8 px-3 rounded-md border font-mono text-xs font-semibold cursor-pointer tabular-nums ${
                        steelBarCount === preset
                          ? 'bg-brand-yellowSoft border-brand-yellow text-ink'
                          : 'bg-white border-zinc-200 text-zinc-600 hover:text-ink'
                      }`}
                    >
                      {preset} bars
                    </button>
                  ))}
                </div>
              </div>
            </>
          ) : (
            <>
              <div className="space-y-2">
                <label
                  htmlFor="estimator-area"
                  className="block text-xs font-semibold text-zinc-600"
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
                  className="w-full h-11 px-3.5 rounded-lg border border-zinc-300 bg-zinc-50 font-mono font-bold text-base text-ink tabular-nums"
                />
                <div className="flex flex-wrap gap-1.5">
                  {AREA_PRESETS.map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setAreaSqFt(preset)}
                      className={`h-8 px-3 rounded-md border font-mono text-xs font-semibold cursor-pointer tabular-nums ${
                        areaSqFt === preset
                          ? 'bg-brand-yellowSoft border-brand-yellow text-ink'
                          : 'bg-white border-zinc-200 text-zinc-600 hover:text-ink'
                      }`}
                    >
                      {preset} sq.ft
                    </button>
                  ))}
                </div>
              </div>

              {/* Stage-specific Thickness Parameter */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <span className="block text-xs font-semibold text-zinc-600">
                    {lang === 'hi' ? '3. मोटाई / विनिर्देश' : '3. Thickness / Spec'}
                  </span>
                  {stage === 'slab' && (
                    <div className="grid grid-cols-3 gap-1.5">
                      {([4, 5, 6] as const).map((tVal) => (
                        <button
                          key={tVal}
                          type="button"
                          onClick={() => setSlabThickness(tVal)}
                          className={`h-9 rounded-lg border font-mono text-xs font-semibold cursor-pointer ${
                            slabThickness === tVal
                              ? 'bg-zinc-900 border-zinc-900 text-brand-yellow'
                              : 'bg-zinc-50 border-zinc-200 text-ink'
                          }`}
                        >
                          {tVal}&quot;
                        </button>
                      ))}
                    </div>
                  )}
                  {stage === 'brickwork' && (
                    <div className="grid grid-cols-2 gap-1.5">
                      {([4.5, 9] as const).map((wVal) => (
                        <button
                          key={wVal}
                          type="button"
                          onClick={() => setWallThickness(wVal)}
                          className={`h-9 rounded-lg border font-mono text-xs font-semibold cursor-pointer ${
                            wallThickness === wVal
                              ? 'bg-zinc-900 border-zinc-900 text-brand-yellow'
                              : 'bg-zinc-50 border-zinc-200 text-ink'
                          }`}
                        >
                          {wVal}&quot; Wall
                        </button>
                      ))}
                    </div>
                  )}
                  {stage === 'plaster' && (
                    <div className="grid grid-cols-3 gap-1.5">
                      {([12, 15, 20] as const).map((pVal) => (
                        <button
                          key={pVal}
                          type="button"
                          onClick={() => setPlasterThickness(pVal)}
                          className={`h-9 rounded-lg border font-mono text-xs font-semibold cursor-pointer ${
                            plasterThickness === pVal
                              ? 'bg-zinc-900 border-zinc-900 text-brand-yellow'
                              : 'bg-zinc-50 border-zinc-200 text-ink'
                          }`}
                        >
                          {pVal}mm
                        </button>
                      ))}
                    </div>
                  )}
                  {stage === 'pcc' && (
                    <div className="grid grid-cols-2 gap-1.5">
                      {([4, 6] as const).map((cVal) => (
                        <button
                          key={cVal}
                          type="button"
                          onClick={() => setPccThickness(cVal)}
                          className={`h-9 rounded-lg border font-mono text-xs font-semibold cursor-pointer ${
                            pccThickness === cVal
                              ? 'bg-zinc-900 border-zinc-900 text-brand-yellow'
                              : 'bg-zinc-50 border-zinc-200 text-ink'
                          }`}
                        >
                          {cVal}&quot; Base
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <div className="space-y-1.5">
                  <span className="block text-xs font-semibold text-zinc-600">
                    {lang === 'hi' ? '4. अधिकृत सीमेंट ब्रांड' : '4. Authorized Cement'}
                  </span>
                  <div className="grid grid-cols-2 gap-1.5">
                    <button
                      type="button"
                      onClick={() => setCementBrandId('wonder-cement')}
                      className={`h-9 rounded-lg border text-xs font-semibold cursor-pointer ${
                        cementBrandId === 'wonder-cement'
                          ? 'bg-red-50 border-brand-red text-brand-red'
                          : 'bg-zinc-50 border-zinc-200 text-ink'
                      }`}
                    >
                      Wonder
                    </button>
                    <button
                      type="button"
                      onClick={() => setCementBrandId('ultratech-cement')}
                      className={`h-9 rounded-lg border text-xs font-semibold cursor-pointer ${
                        cementBrandId === 'ultratech-cement'
                          ? 'bg-brand-yellowSoft border-brand-yellow text-ink'
                          : 'bg-zinc-50 border-zinc-200 text-ink'
                      }`}
                    >
                      UltraTech
                    </button>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Right Live Output */}
        <div className="lg:col-span-6 ui-card p-5 sm:p-6 space-y-5">
          <div className="border-b border-zinc-200 pb-3 flex items-baseline justify-between gap-2">
            <div>
              <p className="font-mono text-xs font-semibold text-brand-red tabular-nums">
                {lang === 'hi' ? estimate.summaryMetricHi : estimate.summaryMetricEn}
              </p>
              <h2 className="font-display font-bold text-lg sm:text-xl text-ink mt-0.5">
                {lang === 'hi' ? estimate.titleHi : estimate.titleEn}
              </h2>
            </div>
          </div>

          <div className="space-y-2.5">
            {estimate.rows.map((row) => (
              <div
                key={row.product.id}
                className="px-4 py-3 rounded-lg border border-zinc-200 bg-zinc-50 flex items-center justify-between gap-4"
              >
                <div>
                  <div className="font-display font-bold text-sm sm:text-base text-ink">
                    {lang === 'hi' ? row.product.name.hi : row.product.name.en}
                  </div>
                  <div className="font-mono text-[11px] text-zinc-500 tabular-nums">
                    HSN {row.product.hsnCode}
                    {row.secondaryLabel ? ` · ${row.secondaryLabel}` : ''}
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <div className="font-mono font-bold text-xl text-brand-red tabular-nums leading-none">
                    {row.quantity}
                  </div>
                  <div className="text-[11px] font-semibold text-zinc-600 mt-0.5">{row.unit}</div>
                </div>
              </div>
            ))}
          </div>

          <p className="text-xs text-zinc-500">
            {lang === 'hi'
              ? 'मानक सिविल संदर्भ मात्रा (बिना मूल्य)। अंतिम मात्रा अपने मिस्त्री / इंजीनियर की ड्राइंग के अनुसार जांचें।'
              : 'Standard civil reference quantities (zero prices). Verify final site quantities with your mason or engineer.'}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={handleAddEstimateToSlip}
              className={`h-11 px-4 rounded-lg font-semibold text-xs sm:text-sm inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                addedFeedback
                  ? 'bg-emerald-700 text-white'
                  : 'bg-brand-red hover:bg-brand-redHover text-white'
              }`}
            >
              {addedFeedback ? (
                <>
                  <Check className="w-4 h-4" aria-hidden="true" />
                  <span>
                    {lang === 'hi'
                      ? 'पर्ची में जुड़ गए!'
                      : 'Added Estimated Items to Requirement Slip!'}
                  </span>
                </>
              ) : (
                <>
                  <Plus className="w-4 h-4" aria-hidden="true" />
                  <span>
                    {lang === 'hi'
                      ? 'पर्ची में जोड़ें'
                      : 'Add All Estimated Items to Requirement Slip'}
                  </span>
                </>
              )}
            </button>

            <a
              href={buildWhatsAppUrl(formatWhatsAppEstimate(estimate))}
              target="_blank"
              rel="noopener noreferrer"
              className="h-11 px-4 rounded-lg bg-brand-yellow hover:bg-brand-yellowDeep text-ink font-semibold text-xs sm:text-sm inline-flex items-center justify-center gap-1.5 transition-colors"
            >
              <MessageSquare className="w-4 h-4" aria-hidden="true" />
              <span>{lang === 'hi' ? 'व्हाट्सएप पर भेजें' : 'Send Estimate on WhatsApp'}</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
