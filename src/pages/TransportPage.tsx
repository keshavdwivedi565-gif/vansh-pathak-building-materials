import { useState, useMemo, useEffect } from 'react';
import { Phone, MessageSquare, Trash2, Check } from 'lucide-react';
import { BUSINESS_INFO, buildWhatsAppUrl } from '../data/businessData';
import { MEDIA_ASSETS } from '../data/mediaAssets';
import { useLanguage } from '../context/LanguageContext';
import { calculateTransportLoadPlan, generateReferenceCode } from '../utils/calculations';

interface DispatchLogItem {
  refCode: string;
  destination: string;
  customerName: string;
  summary: string;
  totalTons: number;
  vehicleClass: string;
  createdAt: string;
}

const DISPATCH_LOG_KEY = 'vpbm_transport_logs_v1';

export function TransportPage() {
  const { lang } = useLanguage();

  const [cementBags, setCementBags] = useState<number>(60);
  const [steelQuintals, setSteelQuintals] = useState<number>(10);
  const [stoneLoads, setStoneLoads] = useState<number>(0);
  const [needsDumper, setNeedsDumper] = useState<boolean>(false);

  const [destination, setDestination] = useState('');
  const [customerName, setCustomerName] = useState('');
  const [notes, setNotes] = useState('');
  const [formError, setFormError] = useState('');
  const [lastBookedRef, setLastBookedRef] = useState<string | null>(null);

  const [dispatchLogs, setDispatchLogs] = useState<DispatchLogItem[]>(() => {
    try {
      const raw = window.localStorage.getItem(DISPATCH_LOG_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(DISPATCH_LOG_KEY, JSON.stringify(dispatchLogs));
    } catch {
      // Ignore storage failures
    }
  }, [dispatchLogs]);

  const loadPlan = useMemo(
    () =>
      calculateTransportLoadPlan({
        cementBags,
        steelQuintals,
        stoneLoads,
        needsDumperUnloading: needsDumper || stoneLoads > 0,
      }),
    [cementBags, steelQuintals, stoneLoads, needsDumper]
  );

  const composeWhatsAppText = (refCode?: string) => {
    const lines = [
      `Namaste ${BUSINESS_INFO.proprietor} ji (${BUSINESS_INFO.name} — Transport Desk),`,
      refCode ? `Dispatch Ref: ${refCode}` : 'Material Transport Request:',
      `Payload Estimate: ${loadPlan.totalTons} Tons (${loadPlan.totalKg} kg) — ${loadPlan.vehicleClassEn}`,
      cementBags > 0 ? `- Cement: ${cementBags} Bags` : '',
      steelQuintals > 0 ? `- Steel / Rods: ${steelQuintals} Quintal` : '',
      stoneLoads > 0 ? `- Crushed Stone / Pebbles: ${stoneLoads} Load` : '',
      needsDumper ? `- Dumper Unloading Requested` : '',
      destination.trim() ? `Site / Village: ${destination.trim()}` : '',
      customerName.trim() ? `Name: ${customerName.trim()}` : '',
      notes.trim() ? `Notes: ${notes.trim()}` : '',
    ].filter(Boolean);
    return lines.join('\n');
  };

  const handleLogDispatch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!destination.trim()) {
      setFormError(
        lang === 'hi'
          ? 'कृपया साइट / गाँव का नाम दर्ज करें।'
          : 'Please enter the delivery site or village.'
      );
      return;
    }
    setFormError('');
    const refCode = generateReferenceCode('TR');
    const summaryParts = [
      cementBags > 0 ? `${cementBags} Bags Cement` : '',
      steelQuintals > 0 ? `${steelQuintals} Qtl Steel` : '',
      stoneLoads > 0 ? `${stoneLoads} Load Stone` : '',
    ].filter(Boolean);

    const record: DispatchLogItem = {
      refCode,
      destination: destination.trim(),
      customerName: customerName.trim() || 'Walk-in / Phone',
      summary: summaryParts.join(' + ') || notes.trim() || 'Custom Load',
      totalTons: loadPlan.totalTons,
      vehicleClass: loadPlan.vehicleClassEn,
      createdAt: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
    };
    setDispatchLogs((prev) => [record, ...prev].slice(0, 6));
    setLastBookedRef(refCode);
  };

  const handleDeleteLog = (refCode: string) => {
    setDispatchLogs((prev) => prev.filter((item) => item.refCode !== refCode));
  };

  return (
    <div className="bg-[#f4f4f2] pb-10">
      {/* Compact Full-Bleed Highway Transport Banner */}
      <section className="photo-band border-b border-zinc-800">
        <img
          src={MEDIA_ASSETS.transportLogistics}
          alt="Heavy commercial material transport truck"
          className="photo-band-img"
        />
        <div className="photo-scrim-banner" aria-hidden="true" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-7 flex flex-col sm:flex-row sm:items-end justify-between gap-4 text-white">
          <div className="space-y-1 max-w-2xl">
            <p className="text-xs font-semibold text-brand-yellow">
              {lang === 'hi'
                ? 'ट्रांसपोर्ट विभाग · बल्क लोड एवं डंपर अनलोडिंग सुविधा'
                : 'Transport Division · Bulk Loads & Hydraulic Dumper Unloading'}
            </p>
            <h1 className="font-display font-bold text-2xl sm:text-3xl">
              {lang === 'hi'
                ? 'मटेरियल ट्रांसपोर्ट एवं लोड डिस्पैच प्लानर'
                : 'Material Transport & Load Dispatch Planner'}
            </h1>
          </div>

          <a
            href={`tel:+91${BUSINESS_INFO.phoneRaw}`}
            className="h-10 px-4 rounded-lg bg-brand-red hover:bg-brand-redHover text-white font-mono font-semibold text-xs sm:text-sm inline-flex items-center gap-1.5 self-start sm:self-auto whitespace-nowrap tabular-nums"
          >
            <Phone className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{BUSINESS_INFO.phoneDisplay}</span>
          </a>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Left: TCI Express-Inspired Payload Weight & Vehicle Advisor */}
        <div className="lg:col-span-6 space-y-4">
          <div className="ui-card p-5 sm:p-6 space-y-4">
            <div>
              <span className="text-xs font-semibold text-brand-red">
                {lang === 'hi' ? 'स्टेप 1 · लोड वजन कैलकुलेटर' : 'Step 1 · Payload Weight Calculator'}
              </span>
              <h2 className="font-display font-bold text-lg text-ink mt-0.5">
                {lang === 'hi'
                  ? 'सामग्री की मात्रा दर्ज कर उपयुक्त वाहन जानें'
                  : 'Enter Load Quantities to Select Vehicle Class'}
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label
                  htmlFor="tr-cement-bags"
                  className="block text-xs font-semibold text-zinc-600 mb-1"
                >
                  {lang === 'hi' ? 'सीमेंट बैग (50kg)' : 'Cement Bags (50kg)'}
                </label>
                <input
                  id="tr-cement-bags"
                  type="number"
                  min={0}
                  max={2000}
                  value={cementBags}
                  onChange={(e) => setCementBags(Math.max(0, Number(e.target.value)))}
                  className="w-full h-10 px-3 rounded-lg border border-zinc-300 bg-zinc-50 font-mono font-bold text-sm text-ink tabular-nums"
                />
              </div>

              <div>
                <label
                  htmlFor="tr-steel-qtl"
                  className="block text-xs font-semibold text-zinc-600 mb-1"
                >
                  {lang === 'hi' ? 'सरिया / स्टील (क्विंटल)' : 'Steel Bars (Quintal)'}
                </label>
                <input
                  id="tr-steel-qtl"
                  type="number"
                  min={0}
                  max={500}
                  value={steelQuintals}
                  onChange={(e) => setSteelQuintals(Math.max(0, Number(e.target.value)))}
                  className="w-full h-10 px-3 rounded-lg border border-zinc-300 bg-zinc-50 font-mono font-bold text-sm text-ink tabular-nums"
                />
              </div>

              <div>
                <label
                  htmlFor="tr-stone-loads"
                  className="block text-xs font-semibold text-zinc-600 mb-1"
                >
                  {lang === 'hi' ? 'गिट्टी / पेबल्स लोड' : 'Stone / Pebble Loads'}
                </label>
                <input
                  id="tr-stone-loads"
                  type="number"
                  min={0}
                  max={50}
                  value={stoneLoads}
                  onChange={(e) => setStoneLoads(Math.max(0, Number(e.target.value)))}
                  className="w-full h-10 px-3 rounded-lg border border-zinc-300 bg-zinc-50 font-mono font-bold text-sm text-ink tabular-nums"
                />
              </div>
            </div>

            <label className="flex items-center gap-2.5 text-xs sm:text-sm text-ink font-medium cursor-pointer select-none">
              <input
                type="checkbox"
                checked={needsDumper}
                onChange={(e) => setNeedsDumper(e.target.checked)}
                className="w-4 h-4 accent-brand-red rounded"
              />
              <span>
                {lang === 'hi'
                  ? 'साइट पर हाइड्रोलिक डंपर अनलोडिंग सुविधा चाहिए'
                  : 'Require Hydraulic Dumper / Tipper Unloading at Site'}
              </span>
            </label>

            {/* Dark High-Contrast Telemetry Readout */}
            <div className="rounded-xl bg-[#141518] text-white p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="space-y-0.5">
                <span className="text-[11px] text-zinc-400">
                  {lang === 'hi' ? 'सुझावित वाहन श्रेणी' : 'Recommended Dispatch Vehicle'}
                </span>
                <div className="font-display font-bold text-base text-brand-yellow">
                  {lang === 'hi' ? loadPlan.vehicleClassHi : loadPlan.vehicleClassEn}
                </div>
                <p className="text-xs text-zinc-300">
                  {lang === 'hi' ? loadPlan.unloadingNoteHi : loadPlan.unloadingNoteEn}
                </p>
              </div>
              <div className="sm:text-right shrink-0 border-t sm:border-t-0 sm:border-l border-zinc-700 pt-2 sm:pt-0 sm:pl-4">
                <div className="font-mono font-bold text-2xl text-white tabular-nums leading-none">
                  {loadPlan.totalTons} T
                </div>
                <div className="font-mono text-[11px] text-zinc-400 tabular-nums mt-1">
                  {loadPlan.totalKg.toLocaleString('en-IN')} kg
                </div>
              </div>
            </div>
          </div>

          {/* Saved Dispatch History */}
          {dispatchLogs.length > 0 && (
            <div className="ui-card p-5 space-y-3">
              <h3 className="font-display font-bold text-sm text-ink">
                {lang === 'hi' ? 'आपकी सेव की गई डिस्पैच रिक्वेस्ट' : 'Recent Dispatch Requests (This Device)'}
              </h3>
              <div className="divide-y divide-zinc-200">
                {dispatchLogs.map((log) => (
                  <div
                    key={log.refCode}
                    className="py-2.5 first:pt-0 last:pb-0 flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 text-xs">
                        <span className="font-mono font-bold text-brand-red tabular-nums">
                          {log.refCode}
                        </span>
                        <span className="text-zinc-400">·</span>
                        <span className="font-semibold text-ink truncate">{log.destination}</span>
                      </div>
                      <div className="text-[11px] text-zinc-600 truncate mt-0.5">
                        {log.summary} · {log.totalTons} T · {log.createdAt}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleDeleteLog(log.refCode)}
                      className="h-7 w-7 rounded hover:bg-red-50 text-zinc-400 hover:text-brand-red inline-flex items-center justify-center shrink-0 cursor-pointer"
                      aria-label={`Delete dispatch ${log.refCode}`}
                    >
                      <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right: Validated Dispatch Request & Instant WhatsApp */}
        <div className="lg:col-span-6 ui-card p-5 sm:p-6 space-y-4">
          <div>
            <span className="text-xs font-semibold text-brand-red">
              {lang === 'hi' ? 'स्टेप 2 · डिस्पैच बुकिंग' : 'Step 2 · Dispatch Request'}
            </span>
            <h2 className="font-display font-bold text-lg text-ink mt-0.5">
              {lang === 'hi' ? 'ट्रांसपोर्ट डिस्पैच अनुरोध दर्ज करें' : 'Log & Send Transport Request'}
            </h2>
          </div>

          <form onSubmit={handleLogDispatch} className="space-y-3.5">
            <div>
              <label htmlFor="transport-dest" className="block text-xs font-semibold text-ink mb-1">
                {lang === 'hi' ? 'साइट / गाँव का नाम *' : 'Delivery Site / Village *'}
              </label>
              <input
                id="transport-dest"
                type="text"
                value={destination}
                onChange={(e) => {
                  setDestination(e.target.value);
                  if (formError) setFormError('');
                }}
                placeholder={
                  lang === 'hi'
                    ? 'जैसे सहसवान, पड़रिया, अंतर, बदायूँ रोड'
                    : 'e.g. Sahaswan, Padariya, Antar, Budaun Road'
                }
                className="w-full h-10 px-3 rounded-lg border border-zinc-300 bg-zinc-50 text-sm text-ink"
              />
              {formError && <p className="text-xs text-brand-red font-medium mt-1">{formError}</p>}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label
                  htmlFor="transport-name"
                  className="block text-xs font-semibold text-ink mb-1"
                >
                  {lang === 'hi' ? 'आपका नाम' : 'Your Name'}
                </label>
                <input
                  id="transport-name"
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder={lang === 'hi' ? 'नाम लिखें' : 'Enter name'}
                  className="w-full h-10 px-3 rounded-lg border border-zinc-300 bg-zinc-50 text-sm text-ink"
                />
              </div>

              <div>
                <label
                  htmlFor="transport-notes"
                  className="block text-xs font-semibold text-ink mb-1"
                >
                  {lang === 'hi' ? 'अतिरिक्त विवरण' : 'Site Access / Notes'}
                </label>
                <input
                  id="transport-notes"
                  type="text"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder={lang === 'hi' ? 'गली की चौड़ाई / समय' : 'Lane width / preferred time'}
                  className="w-full h-10 px-3 rounded-lg border border-zinc-300 bg-zinc-50 text-sm text-ink"
                />
              </div>
            </div>

            {lastBookedRef && (
              <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-xs text-emerald-900 flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 font-semibold">
                  <Check className="w-4 h-4 text-emerald-700" aria-hidden="true" />
                  <span>
                    {lang === 'hi' ? 'डिस्पैच रेफ़रेंस सेव हुआ:' : 'Dispatch Reference Saved:'}{' '}
                    <span className="font-mono tabular-nums">{lastBookedRef}</span>
                  </span>
                </span>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
              <button
                type="submit"
                className="h-11 px-4 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-white font-semibold text-xs sm:text-sm cursor-pointer transition-colors"
              >
                {lang === 'hi' ? 'रेफ़रेंस सेव करें' : 'Save Dispatch Ref'}
              </button>

              <a
                href={buildWhatsAppUrl(composeWhatsAppText(lastBookedRef ?? undefined))}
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
