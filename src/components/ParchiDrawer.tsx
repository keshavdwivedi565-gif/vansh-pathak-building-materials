import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  X,
  Plus,
  Minus,
  Trash2,
  MessageSquare,
  Printer,
  Copy,
  Check,
  Bookmark,
  FolderOpen,
} from 'lucide-react';
import { useParchi } from '../context/ParchiContext';
import { useLanguage } from '../context/LanguageContext';
import { BUSINESS_INFO, PRODUCTS, buildWhatsAppUrl } from '../data/businessData';

const QUICK_STARTER_KITS = [
  {
    id: 'kit-slab',
    labelEn: 'RCC Slab Starter Kit',
    labelHi: 'आरसीसी छत किट',
    items: [
      { id: 'wonder-cement', qty: 50, unit: 'Bags' },
      { id: 'iron-rods', qty: 8, unit: 'Quintal' },
      { id: 'iron-wire', qty: 8, unit: 'Kg' },
      { id: 'crushed-stone-item', qty: 2, unit: 'Load' },
    ],
  },
  {
    id: 'kit-masonry',
    labelEn: 'Brickwork & Plaster Kit',
    labelHi: 'चिनाई व प्लास्टर किट',
    items: [
      { id: 'ultratech-cement', qty: 30, unit: 'Bags' },
      { id: 'iron-wire', qty: 5, unit: 'Kg' },
    ],
  },
  {
    id: 'kit-hardware',
    labelEn: 'Steel & Hardware Kit',
    labelHi: 'सरिया व हार्डवेयर किट',
    items: [
      { id: 'hot-rolled-steel-angle-bar', qty: 2, unit: 'Quintal' },
      { id: 'galvanized-iron-wire-item', qty: 10, unit: 'Kg' },
      { id: 'steel-bolt', qty: 5, unit: 'Kg' },
      { id: 'steel-screws-item', qty: 4, unit: 'Packets' },
    ],
  },
];

export function ParchiDrawer() {
  const {
    items,
    savedSlips,
    drawerOpen,
    closeDrawer,
    addItemsBulk,
    updateQuantity,
    updateUnit,
    removeItem,
    clearItems,
    saveCurrentSlip,
    loadSavedSlip,
    deleteSavedSlip,
  } = useParchi();
  const { lang, t } = useLanguage();

  const [customerName, setCustomerName] = useState('');
  const [siteLocation, setSiteLocation] = useState('');
  const [saveTitle, setSaveTitle] = useState('');
  const [showSaveInput, setShowSaveInput] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeDrawer();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [drawerOpen, closeDrawer]);

  if (!drawerOpen) return null;

  const formatRequirementText = () => {
    const header = `Namaste ${BUSINESS_INFO.proprietor} ji (${BUSINESS_INFO.name}),\nPlease share availability for my Material Requirement Slip:`;
    const itemLines = items.map(
      (item, idx) =>
        `${idx + 1}. ${item.name.en}${item.hsnCode ? ` [HSN ${item.hsnCode}]` : ''} — ${item.quantity} ${item.unit}`
    );
    const metaLines = [
      customerName.trim() ? `Name: ${customerName.trim()}` : '',
      siteLocation.trim() ? `Site / Village: ${siteLocation.trim()}` : '',
    ].filter(Boolean);

    return [header, '', ...itemLines, ...(metaLines.length ? ['', ...metaLines] : [])].join('\n');
  };

  const handleCopySlip = async () => {
    try {
      await navigator.clipboard.writeText(formatRequirementText());
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard failures
    }
  };

  const handleApplyKit = (kit: (typeof QUICK_STARTER_KITS)[number]) => {
    const toAdd = kit.items
      .map((entry) => {
        const prod = PRODUCTS.find((p) => p.id === entry.id);
        if (!prod) return null;
        return {
          id: prod.id,
          name: prod.name,
          hsnCode: prod.hsnCode,
          unit: entry.unit,
          allowedUnits: prod.allowedUnits,
          quantity: entry.qty,
        };
      })
      .filter((x): x is NonNullable<typeof x> => Boolean(x));
    addItemsBulk(toAdd);
  };

  const handleSaveSlipSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (saveCurrentSlip(saveTitle)) {
      setSaveTitle('');
      setShowSaveInput(false);
      setSaveSuccess(true);
      window.setTimeout(() => setSaveSuccess(false), 1800);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Material Requirement Slip"
    >
      <button
        type="button"
        onClick={closeDrawer}
        className="flex-1 cursor-default"
        aria-label="Close Requirement Slip backdrop"
      />

      <div className="relative w-full max-w-md bg-white text-ink h-full shadow-2xl border-l border-zinc-200 flex flex-col">
        <div className="h-[3px] w-full flex shrink-0" aria-hidden="true">
          <div className="w-2/3 bg-brand-red" />
          <div className="w-1/3 bg-brand-yellow" />
        </div>

        {/* Drawer Header */}
        <div className="px-5 py-3.5 border-b border-zinc-200 flex items-center justify-between gap-3 shrink-0 bg-zinc-50">
          <div className="min-w-0">
            <h2 className="font-display font-bold text-base text-ink truncate">
              {lang === 'hi' ? 'मटेरियल पर्ची (Requirement Slip)' : 'Material Requirement Slip'}
            </h2>
            <p className="text-xs text-zinc-500 truncate">
              {items.length} {lang === 'hi' ? 'आइटम' : 'items'} · GSTIN {BUSINESS_INFO.gstin}
            </p>
          </div>

          <button
            type="button"
            onClick={closeDrawer}
            className="h-9 w-9 rounded-lg border border-zinc-200 hover:bg-zinc-200/60 bg-white text-ink inline-flex items-center justify-center shrink-0 cursor-pointer"
            aria-label="Close Requirement Slip"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {items.length === 0 ? (
            <div className="py-4 space-y-5">
              <div className="space-y-1">
                <h3 className="font-display font-bold text-base text-ink">
                  {lang === 'hi' ? 'आपकी मटेरियल पर्ची खाली है' : 'Your Requirement Slip is Empty'}
                </h3>
                <p className="text-xs sm:text-sm text-zinc-600">
                  {lang === 'hi'
                    ? 'नीचे से तैयार किट चुनें, या कैटलॉग व एस्टिमेटर से आइटम जोड़ें।'
                    : 'Load a ready project kit below, or add items from the Catalog and Estimator.'}
                </p>
              </div>

              {/* 1-Click Starter Kits */}
              <div className="space-y-2">
                <div className="text-xs font-semibold text-zinc-500">
                  {lang === 'hi' ? 'तैयार निर्माण किट (1-क्लिक जोड़ें)' : '1-Click Starter Kits'}
                </div>
                {QUICK_STARTER_KITS.map((kit) => (
                  <button
                    key={kit.id}
                    type="button"
                    onClick={() => handleApplyKit(kit)}
                    className="w-full p-3 rounded-lg border border-zinc-200 hover:border-brand-red bg-zinc-50 hover:bg-red-50/40 text-left flex items-center justify-between gap-3 transition-colors cursor-pointer"
                  >
                    <div>
                      <div className="font-display font-semibold text-sm text-ink">
                        {lang === 'hi' ? kit.labelHi : kit.labelEn}
                      </div>
                      <div className="text-xs text-zinc-500">
                        {kit.items.length} {lang === 'hi' ? 'मुख्य सामग्री आइटम' : 'core material items'}
                      </div>
                    </div>
                    <Plus className="w-4 h-4 text-brand-red shrink-0" aria-hidden="true" />
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-2 gap-2 pt-1">
                <Link
                  to="/materials"
                  onClick={closeDrawer}
                  className="h-10 px-3 rounded-lg bg-brand-red hover:bg-brand-redHover text-white font-semibold text-xs inline-flex items-center justify-center transition-colors"
                >
                  {lang === 'hi' ? '21 मटेरियल देखें' : 'Browse 21 Items'}
                </Link>
                <Link
                  to="/estimator"
                  onClick={closeDrawer}
                  className="h-10 px-3 rounded-lg border border-zinc-300 hover:bg-zinc-100 bg-white text-ink font-semibold text-xs inline-flex items-center justify-center transition-colors"
                >
                  {lang === 'hi' ? 'एस्टिमेटर खोलें' : 'Open Estimator'}
                </Link>
              </div>
            </div>
          ) : (
            <>
              <div className="space-y-2.5">
                {items.map((item) => (
                  <div
                    key={item.id}
                    className="p-3 rounded-lg border border-zinc-200 bg-zinc-50 space-y-2.5"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <div className="font-display font-semibold text-sm text-ink leading-snug">
                          {t(item.name)}
                        </div>
                        {item.hsnCode && (
                          <span className="font-mono text-[11px] text-zinc-500 tabular-nums">
                            HSN {item.hsnCode}
                          </span>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => removeItem(item.id)}
                        className="h-7 w-7 rounded hover:bg-red-50 text-zinc-400 hover:text-brand-red inline-flex items-center justify-center shrink-0 cursor-pointer"
                        aria-label={`Remove ${item.name.en}`}
                      >
                        <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>

                    <div className="flex items-center justify-between gap-2">
                      <div className="inline-flex items-center rounded-md border border-zinc-300 bg-white">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="h-8 w-8 inline-flex items-center justify-center text-ink hover:bg-zinc-100 rounded-l-md cursor-pointer"
                          aria-label={`Decrease quantity of ${item.name.en}`}
                        >
                          <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                        <input
                          type="number"
                          min={1}
                          value={item.quantity}
                          onChange={(e) => {
                            const val = parseInt(e.target.value, 10);
                            if (!Number.isNaN(val) && val > 0) {
                              updateQuantity(item.id, val);
                            }
                          }}
                          aria-label={`Quantity for ${item.name.en}`}
                          className="w-14 h-8 text-center font-mono font-semibold text-xs text-ink bg-transparent border-x border-zinc-200 focus:outline-none tabular-nums"
                        />
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="h-8 w-8 inline-flex items-center justify-center text-ink hover:bg-zinc-100 rounded-r-md cursor-pointer"
                          aria-label={`Increase quantity of ${item.name.en}`}
                        >
                          <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </div>

                      <select
                        value={item.unit}
                        onChange={(e) => updateUnit(item.id, e.target.value)}
                        aria-label={`Unit for ${item.name.en}`}
                        className="h-8 px-2 rounded-md border border-zinc-300 bg-white text-xs font-semibold text-ink"
                      >
                        {item.allowedUnits.map((u) => (
                          <option key={u} value={u}>
                            {u}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                ))}
              </div>

              {/* Save Named Slip */}
              <div className="pt-2 border-t border-zinc-200">
                {!showSaveInput ? (
                  <button
                    type="button"
                    onClick={() => setShowSaveInput(true)}
                    className="text-xs font-semibold text-brand-red hover:underline inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <Bookmark className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>
                      {saveSuccess
                        ? lang === 'hi'
                          ? 'पर्ची सेव हो गई'
                          : 'Slip Saved to Device'
                        : lang === 'hi'
                          ? 'इस पर्ची को नाम देकर सेव करें'
                          : 'Save This Slip for Later Reuse'}
                    </span>
                  </button>
                ) : (
                  <form onSubmit={handleSaveSlipSubmit} className="flex gap-2">
                    <input
                      type="text"
                      value={saveTitle}
                      onChange={(e) => setSaveTitle(e.target.value)}
                      placeholder={lang === 'hi' ? 'नाम लिखें (जैसे छत फेज 1)' : 'Slip name (e.g. Slab Phase 1)'}
                      aria-label="Name for saved slip"
                      className="flex-1 h-9 px-3 rounded-lg border border-zinc-300 text-xs text-ink"
                      required
                    />
                    <button
                      type="submit"
                      className="h-9 px-3 rounded-lg bg-ink text-white text-xs font-semibold cursor-pointer whitespace-nowrap"
                    >
                      {lang === 'hi' ? 'सेव' : 'Save'}
                    </button>
                  </form>
                )}
              </div>

              {/* Customer Details */}
              <div className="pt-2 border-t border-zinc-200 grid grid-cols-2 gap-2">
                <input
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder={lang === 'hi' ? 'आपका नाम' : 'Your Name'}
                  aria-label="Customer name"
                  className="h-9 px-3 rounded-lg border border-zinc-200 bg-zinc-50 text-xs text-ink"
                />
                <input
                  type="text"
                  value={siteLocation}
                  onChange={(e) => setSiteLocation(e.target.value)}
                  placeholder={lang === 'hi' ? 'गाँव / साइट' : 'Site / Village'}
                  aria-label="Site or village location"
                  className="h-9 px-3 rounded-lg border border-zinc-200 bg-zinc-50 text-xs text-ink"
                />
              </div>
            </>
          )}

          {/* Saved Slips List (Always accessible) */}
          {savedSlips.length > 0 && (
            <div className="pt-3 border-t border-zinc-200 space-y-2">
              <div className="text-xs font-semibold text-zinc-500 flex items-center gap-1.5">
                <FolderOpen className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{lang === 'hi' ? 'सेव की गई पर्चियाँ' : 'Saved Slips'}</span>
              </div>
              <div className="space-y-1.5">
                {savedSlips.map((saved) => (
                  <div
                    key={saved.id}
                    className="px-3 py-2 rounded-lg border border-zinc-200 bg-white flex items-center justify-between gap-2"
                  >
                    <button
                      type="button"
                      onClick={() => loadSavedSlip(saved.id)}
                      className="text-left min-w-0 flex-1 cursor-pointer group"
                    >
                      <div className="text-xs font-semibold text-ink group-hover:text-brand-red truncate">
                        {saved.title}
                      </div>
                      <div className="text-[11px] text-zinc-500">
                        {saved.items.length} items · {saved.savedAt}
                      </div>
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteSavedSlip(saved.id)}
                      className="h-7 w-7 rounded hover:bg-red-50 text-zinc-400 hover:text-brand-red inline-flex items-center justify-center shrink-0 cursor-pointer"
                      aria-label={`Delete saved slip ${saved.title}`}
                    >
                      <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Drawer Actions */}
        {items.length > 0 && (
          <div className="p-4 border-t border-zinc-200 bg-zinc-50 space-y-2 shrink-0">
            <a
              href={buildWhatsAppUrl(formatRequirementText())}
              target="_blank"
              rel="noopener noreferrer"
              className="h-11 w-full rounded-lg bg-brand-red hover:bg-brand-redHover text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors"
            >
              <MessageSquare className="w-4 h-4" aria-hidden="true" />
              <span>
                {lang === 'hi'
                  ? 'व्हाट्सएप पर पूरी पर्ची भेजें'
                  : 'Send Requirement Slip on WhatsApp'}
              </span>
            </a>

            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={handleCopySlip}
                className="h-9 rounded-lg border border-zinc-300 bg-white hover:bg-zinc-100 text-ink font-medium text-xs inline-flex items-center justify-center gap-1.5 cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
                    <span>{lang === 'hi' ? 'कॉपी' : 'Copied'}</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{lang === 'hi' ? 'कॉपी' : 'Copy'}</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => window.print()}
                className="h-9 rounded-lg border border-zinc-300 bg-white hover:bg-zinc-100 text-ink font-medium text-xs inline-flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{lang === 'hi' ? 'प्रिंट' : 'Print'}</span>
              </button>

              <button
                type="button"
                onClick={clearItems}
                className="h-9 rounded-lg border border-zinc-200 bg-white hover:bg-red-50 text-zinc-600 hover:text-brand-red font-medium text-xs inline-flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{lang === 'hi' ? 'हटाएँ' : 'Clear'}</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
