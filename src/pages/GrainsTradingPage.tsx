import { useState, useMemo, useEffect } from 'react';
import { Phone, MessageSquare, Trash2, Check } from 'lucide-react';
import { BUSINESS_INFO, buildWhatsAppUrl } from '../data/businessData';
import { MEDIA_ASSETS } from '../data/mediaAssets';
import { useLanguage } from '../context/LanguageContext';
import { calculateGrainLot, generateReferenceCode } from '../utils/calculations';
import { type GrainCommodityId, getCommodityMeta } from '../utils/grainMarketData';
import { GrainMarketTrendChart } from '../components/GrainMarketTrendChart';

interface GrainLotLog {
  refCode: string;
  tradeMode: 'Sell Grain' | 'Buy Grain';
  commodity: string;
  sacks: number;
  sackKg: number;
  totalQuintals: number;
  location: string;
}

const GRAIN_LOG_KEY = 'vpbm_grain_logs_v1';

export function GrainsTradingPage() {
  const { lang } = useLanguage();

  const [tradeMode, setTradeMode] = useState<'Sell Grain' | 'Buy Grain'>('Sell Grain');
  const [selectedCommodityId, setSelectedCommodityId] = useState<GrainCommodityId>('wheat');
  const [commodity, setCommodity] = useState('Wheat (गेहूँ)');

  const handleSelectMarketCommodity = (id: GrainCommodityId) => {
    setSelectedCommodityId(id);
    setCommodity(getCommodityMeta(id).formLabel);
  };
  const [sackCount, setSackCount] = useState<number>(60);
  const [sackWeightKg, setSackWeightKg] = useState<50 | 60 | 100>(50);
  const [locationName, setLocationName] = useState('');
  const [partyName, setPartyName] = useState('');
  const [formError, setFormError] = useState('');
  const [lastRef, setLastRef] = useState<string | null>(null);

  const [logs, setLogs] = useState<GrainLotLog[]>(() => {
    try {
      const raw = window.localStorage.getItem(GRAIN_LOG_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(GRAIN_LOG_KEY, JSON.stringify(logs));
    } catch {
      // Ignore storage failures
    }
  }, [logs]);

  const lotCalc = useMemo(
    () => calculateGrainLot({ sackCount, sackWeightKg }),
    [sackCount, sackWeightKg]
  );

  const composeGrainWhatsApp = (refCode?: string) => {
    const lines = [
      `Namaste ${BUSINESS_INFO.proprietor} ji (${BUSINESS_INFO.name} — Grains Trading Agency),`,
      refCode ? `Lot Ref: ${refCode}` : `Trade Enquiry: ${tradeMode}`,
      `Commodity: ${commodity}`,
      `Lot Weight: ${sackCount} sacks × ${sackWeightKg}kg = ${lotCalc.totalQuintals} Quintals (${lotCalc.totalMetricTons} MT)`,
      locationName.trim() ? `Village / Town: ${locationName.trim()}` : '',
      partyName.trim() ? `Name: ${partyName.trim()}` : '',
    ].filter(Boolean);
    return lines.join('\n');
  };

  const handleSaveLot = (e: React.FormEvent) => {
    e.preventDefault();
    if (!locationName.trim()) {
      setFormError(
        lang === 'hi'
          ? 'कृपया गाँव / शहर का नाम लिखें।'
          : 'Please enter your village or town.'
      );
      return;
    }
    setFormError('');
    const refCode = generateReferenceCode('GR');
    setLogs((prev) =>
      [
        {
          refCode,
          tradeMode,
          commodity,
          sacks: sackCount,
          sackKg: sackWeightKg,
          totalQuintals: lotCalc.totalQuintals,
          location: locationName.trim(),
        },
        ...prev,
      ].slice(0, 6)
    );
    setLastRef(refCode);
  };

  return (
    <div className="bg-[#f4f4f2] pb-10">
      {/* Compact Photographic Banner */}
      <section className="photo-band border-b border-zinc-800">
        <img
          src={MEDIA_ASSETS.grainsTrading}
          alt="Agricultural grains sacks and brass scoop"
          className="photo-band-img"
        />
        <div className="photo-scrim-banner" aria-hidden="true" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-7 flex flex-col sm:flex-row sm:items-end justify-between gap-4 text-white">
          <div className="space-y-1 max-w-2xl">
            <p className="text-xs font-semibold text-brand-yellow">
              {lang === 'hi'
                ? 'अनाज व्यापार विभाग · प्रोप्राइटर आशीर्वाद पाठक'
                : 'Grains Trading Division · Proprietor Ashirwad Pathak'}
            </p>
            <h1 className="font-display font-bold text-2xl sm:text-3xl">
              {lang === 'hi' ? 'अनाज ट्रेडिंग एजेंसी व लॉट कैलकुलेटर' : 'Grains Trading Agency & Lot Calculator'}
            </h1>
          </div>

          <a
            href={`tel:+91${BUSINESS_INFO.phoneRaw}`}
            className="h-10 px-4 rounded-lg bg-brand-yellow hover:bg-brand-yellowDeep text-ink font-mono font-semibold text-xs sm:text-sm inline-flex items-center gap-1.5 self-start sm:self-auto whitespace-nowrap tabular-nums"
          >
            <Phone className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{BUSINESS_INFO.phoneDisplay}</span>
          </a>
        </div>
      </section>

      {/* 30-Day Recharts Market Trend Visualization */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <GrainMarketTrendChart
          selectedCommodityId={selectedCommodityId}
          onSelectCommodity={handleSelectMarketCommodity}
        />
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Left: Sack-to-Quintal Lot Calculator */}
        <div className="lg:col-span-6 space-y-4">
          <div className="ui-card p-5 sm:p-6 space-y-4">
            <div>
              <span className="text-xs font-semibold text-brand-red">
                {lang === 'hi' ? 'बोरी से क्विंटल / टन गणना' : 'Sack-to-Quintal Weighment Calculator'}
              </span>
              <h2 className="font-display font-bold text-lg text-ink mt-0.5">
                {lang === 'hi' ? 'अनाज लॉट वजन निकालें' : 'Calculate Grain Lot Weight'}
              </h2>
            </div>

            <div className="grid grid-cols-2 gap-2">
              {(['Sell Grain', 'Buy Grain'] as const).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setTradeMode(mode)}
                  className={`h-9 rounded-lg border text-xs font-semibold cursor-pointer transition-colors ${
                    tradeMode === mode
                      ? 'bg-brand-red border-brand-red text-white'
                      : 'bg-zinc-50 border-zinc-200 text-ink hover:bg-zinc-100'
                  }`}
                >
                  {mode === 'Sell Grain'
                    ? lang === 'hi'
                      ? 'अनाज बेचना है'
                      : 'Sell Grain'
                    : lang === 'hi'
                      ? 'अनाज खरीदना है'
                      : 'Buy Grain'}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label
                  htmlFor="grain-sack-count"
                  className="block text-xs font-semibold text-zinc-600 mb-1"
                >
                  {lang === 'hi' ? 'बोरियों की संख्या (Sacks)' : 'Number of Sacks'}
                </label>
                <input
                  id="grain-sack-count"
                  type="number"
                  min={1}
                  max={50000}
                  value={sackCount}
                  onChange={(e) => setSackCount(Math.max(1, Number(e.target.value)))}
                  className="w-full h-10 px-3 rounded-lg border border-zinc-300 bg-zinc-50 font-mono font-bold text-sm text-ink tabular-nums"
                />
              </div>

              <div>
                <span className="block text-xs font-semibold text-zinc-600 mb-1">
                  {lang === 'hi' ? 'प्रति बोरी वजन' : 'Weight per Sack'}
                </span>
                <div className="grid grid-cols-3 gap-1.5">
                  {([50, 60, 100] as const).map((kg) => (
                    <button
                      key={kg}
                      type="button"
                      onClick={() => setSackWeightKg(kg)}
                      className={`h-10 rounded-lg border font-mono text-xs font-bold cursor-pointer tabular-nums ${
                        sackWeightKg === kg
                          ? 'bg-zinc-900 border-zinc-900 text-brand-yellow'
                          : 'bg-zinc-50 border-zinc-200 text-ink'
                      }`}
                    >
                      {kg}kg
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Weight Readout */}
            <div className="rounded-xl bg-[#141518] text-white p-4 grid grid-cols-3 gap-3 text-center">
              <div>
                <div className="text-[11px] text-zinc-400">
                  {lang === 'hi' ? 'कुल क्विंटल' : 'Quintals'}
                </div>
                <div className="font-mono font-bold text-xl text-brand-yellow tabular-nums mt-0.5">
                  {lotCalc.totalQuintals}
                </div>
              </div>
              <div className="border-x border-zinc-700">
                <div className="text-[11px] text-zinc-400">
                  {lang === 'hi' ? 'मीट्रिक टन' : 'Metric Tons'}
                </div>
                <div className="font-mono font-bold text-xl text-white tabular-nums mt-0.5">
                  {lotCalc.totalMetricTons}
                </div>
              </div>
              <div>
                <div className="text-[11px] text-zinc-400">
                  {lang === 'hi' ? 'कुल किग्रा' : 'Total Kg'}
                </div>
                <div className="font-mono font-bold text-xl text-white tabular-nums mt-0.5">
                  {lotCalc.totalKg.toLocaleString('en-IN')}
                </div>
              </div>
            </div>
          </div>

          {logs.length > 0 && (
            <div className="ui-card p-5 space-y-2.5">
              <h3 className="font-display font-bold text-sm text-ink">
                {lang === 'hi' ? 'सेव की गई अनाज पूछताछ' : 'Saved Grain Lot Enquiries'}
              </h3>
              <div className="divide-y divide-zinc-200">
                {logs.map((log) => (
                  <div
                    key={log.refCode}
                    className="py-2 first:pt-0 last:pb-0 flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0 text-xs">
                      <span className="font-mono font-bold text-brand-red tabular-nums">
                        {log.refCode}
                      </span>{' '}
                      · <strong className="text-ink">{log.commodity}</strong> ·{' '}
                      <span className="font-mono tabular-nums">{log.totalQuintals} Qtl</span> (
                      {log.location})
                    </div>
                    <button
                      type="button"
                      onClick={() => setLogs((prev) => prev.filter((l) => l.refCode !== log.refCode))}
                      className="h-7 w-7 rounded hover:bg-red-50 text-zinc-400 hover:text-brand-red inline-flex items-center justify-center shrink-0 cursor-pointer"
                      aria-label={`Delete lot ${log.refCode}`}
                    >
                      <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right: Direct Grain Enquiry Desk */}
        <div className="lg:col-span-6 ui-card p-5 sm:p-6 space-y-4">
          <div>
            <span className="text-xs font-semibold text-brand-red">
              {lang === 'hi' ? 'सीधा व्यापार संपर्क' : 'Direct Trade Desk'}
            </span>
            <h2 className="font-display font-bold text-lg text-ink mt-0.5">
              {lang === 'hi' ? 'अनाज एजेंसी को विवरण भेजें' : 'Send Grain Trade Enquiry'}
            </h2>
          </div>

          <form onSubmit={handleSaveLot} className="space-y-3.5">
            <div>
              <label htmlFor="grain-commodity" className="block text-xs font-semibold text-ink mb-1">
                {lang === 'hi' ? 'अनाज / फसल का नाम' : 'Grain / Commodity'}
              </label>
              <input
                id="grain-commodity"
                type="text"
                value={commodity}
                onChange={(e) => setCommodity(e.target.value)}
                placeholder={lang === 'hi' ? 'जैसे गेहूँ, धान, सरसों, बाजरा' : 'e.g. Wheat, Paddy, Mustard, Millet'}
                className="w-full h-10 px-3 rounded-lg border border-zinc-300 bg-zinc-50 text-sm text-ink"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label htmlFor="grain-loc" className="block text-xs font-semibold text-ink mb-1">
                  {lang === 'hi' ? 'गाँव / शहर *' : 'Village / Town *'}
                </label>
                <input
                  id="grain-loc"
                  type="text"
                  value={locationName}
                  onChange={(e) => {
                    setLocationName(e.target.value);
                    if (formError) setFormError('');
                  }}
                  placeholder={lang === 'hi' ? 'स्थान लिखें' : 'Enter village or town'}
                  className="w-full h-10 px-3 rounded-lg border border-zinc-300 bg-zinc-50 text-sm text-ink"
                />
                {formError && <p className="text-xs text-brand-red font-medium mt-1">{formError}</p>}
              </div>

              <div>
                <label htmlFor="grain-name" className="block text-xs font-semibold text-ink mb-1">
                  {lang === 'hi' ? 'आपका नाम' : 'Your Name'}
                </label>
                <input
                  id="grain-name"
                  type="text"
                  value={partyName}
                  onChange={(e) => setPartyName(e.target.value)}
                  placeholder={lang === 'hi' ? 'अपना नाम लिखें' : 'Enter your name'}
                  className="w-full h-10 px-3 rounded-lg border border-zinc-300 bg-zinc-50 text-sm text-ink"
                />
              </div>
            </div>

            {lastRef && (
              <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-xs text-emerald-900 inline-flex items-center gap-1.5 font-semibold w-full">
                <Check className="w-4 h-4 text-emerald-700" aria-hidden="true" />
                <span>
                  {lang === 'hi' ? 'लॉट रेफ़रेंस सेव हुआ:' : 'Lot Reference Saved:'}{' '}
                  <span className="font-mono tabular-nums">{lastRef}</span>
                </span>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
              <button
                type="submit"
                className="h-11 px-4 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-white font-semibold text-xs sm:text-sm cursor-pointer transition-colors"
              >
                {lang === 'hi' ? 'लॉट सेव करें' : 'Save Lot Ref'}
              </button>

              <a
                href={buildWhatsAppUrl(composeGrainWhatsApp(lastRef ?? undefined))}
                target="_blank"
                rel="noopener noreferrer"
                className="h-11 px-4 rounded-lg bg-brand-red hover:bg-brand-redHover text-white font-semibold text-xs sm:text-sm inline-flex items-center justify-center gap-1.5 transition-colors"
              >
                <MessageSquare className="w-4 h-4" aria-hidden="true" />
                <span>{lang === 'hi' ? 'व्हाट्सएप पर भेजें' : 'Send via WhatsApp'}</span>
              </a>
            </div>
          </form>

          <p className="text-xs text-zinc-500 pt-2 border-t border-zinc-100">
            {BUSINESS_INFO.addressFull} · {lang === 'hi' ? BUSINESS_INFO.hoursHi : BUSINESS_INFO.hoursEn}
          </p>
        </div>
      </section>
    </div>
  );
}
