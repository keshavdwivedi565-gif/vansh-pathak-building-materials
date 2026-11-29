import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  X,
  Plus,
  Minus,
  Trash2,
  MessageSquare,
  Printer,
  ClipboardList,
  Copy,
  Check,
  Calculator,
  Package,
} from 'lucide-react';
import { useParchi } from '../context/ParchiContext';
import { useLanguage } from '../context/LanguageContext';
import { BUSINESS_INFO, buildWhatsAppUrl } from '../data/businessData';

export function ParchiDrawer() {
  const {
    items,
    drawerOpen,
    closeDrawer,
    updateQuantity,
    updateUnit,
    removeItem,
    clearItems,
  } = useParchi();
  const { lang, t } = useLanguage();

  const [rendered, setRendered] = useState(drawerOpen);
  const [visible, setVisible] = useState(false);

  const [customerName, setCustomerName] = useState('');
  const [siteLocation, setSiteLocation] = useState('');
  const [dispatchType, setDispatchType] = useState('Site Transport Required');
  const [timeline, setTimeline] = useState('Within 2–3 Days');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (drawerOpen) {
      setRendered(true);
      const raf = window.requestAnimationFrame(() => setVisible(true));
      return () => window.cancelAnimationFrame(raf);
    }
    setVisible(false);
    const timer = window.setTimeout(() => setRendered(false), 260);
    return () => window.clearTimeout(timer);
  }, [drawerOpen]);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeDrawer();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [drawerOpen, closeDrawer]);

  if (!rendered) return null;

  const formatRequirementText = () => {
    const header = `Namaste ${BUSINESS_INFO.proprietor} ji (${BUSINESS_INFO.name}),\nPlease share availability for my Material Requirement Slip:`;
    const itemLines = items.map(
      (item, idx) =>
        `${idx + 1}. ${item.name.en}${item.hsnCode ? ` [HSN ${item.hsnCode}]` : ''} — ${item.quantity} ${item.unit}`
    );
    const metaLines = [
      `Fulfilment: ${dispatchType}`,
      `Timeline: ${timeline}`,
      customerName.trim() ? `Name: ${customerName.trim()}` : '',
      siteLocation.trim() ? `Site / Village: ${siteLocation.trim()}` : '',
    ].filter(Boolean);

    return [header, '', ...itemLines, '', ...metaLines].join('\n');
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

  return (
    <div
      className={`fixed inset-0 z-50 flex justify-end bg-black/40 backdrop-blur-sm drawer-backdrop ${
        visible ? 'drawer-backdrop-in' : 'drawer-backdrop-out'
      }`}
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

      <div
        className={`relative w-full max-w-md bg-surface text-ink h-full shadow-sheet border-l border-line-subtle flex flex-col drawer-panel ${
          visible ? 'drawer-panel-in' : 'drawer-panel-out'
        }`}
      >
        {/* Top Accent Strip */}
        <div className="h-1 w-full flex shrink-0" aria-hidden="true">
          <div className="w-2/3 bg-brand-red" />
          <div className="w-1/3 bg-brand-yellow" />
        </div>

        {/* Drawer Header */}
        <div className="px-5 py-4 border-b border-line-subtle flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-md bg-red-50 border border-red-200 text-brand-red flex items-center justify-center shrink-0">
              <ClipboardList className="w-4 h-4" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <h2 className="font-display font-bold text-base text-ink truncate">
                {lang === 'hi' ? 'मटेरियल आवश्यकता सूची' : 'Material Requirement Slip'}
              </h2>
              <p className="text-xs text-ink-secondary truncate">
                {lang === 'hi'
                  ? `${items.length} चयनित मटेरियल • बिना मूल्य पूछताछ`
                  : `${items.length} shortlisted items • Direct quotation`}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={closeDrawer}
            className="h-9 w-9 rounded-md border border-line-subtle hover:bg-muted text-ink inline-flex items-center justify-center shrink-0 cursor-pointer"
            aria-label="Close Requirement Slip"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {items.length === 0 ? (
            <div className="py-10 text-center space-y-5">
              <div className="w-12 h-12 rounded-md bg-muted border border-line-subtle text-ink-secondary mx-auto flex items-center justify-center">
                <Package className="w-5 h-5" aria-hidden="true" />
              </div>
              <div className="space-y-1.5">
                <h3 className="font-display font-bold text-lg text-ink">
                  {lang === 'hi'
                    ? 'अभी कोई मटेरियल चयनित नहीं है'
                    : 'No Materials Shortlisted Yet'}
                </h3>
                <p className="text-sm text-ink-secondary max-w-xs mx-auto">
                  {lang === 'hi'
                    ? 'कैटलॉग या क्वांटिटी एस्टिमेटर से एक से अधिक सामग्री जोड़कर एक साथ पूछताछ भेजें।'
                    : 'Shortlist multiple materials from the catalog or Quantity Estimator to request combined availability.'}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-2.5 pt-2">
                <Link
                  to="/materials"
                  onClick={closeDrawer}
                  className="h-11 px-4 rounded-md bg-brand-red hover:bg-brand-redHover text-white font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors"
                >
                  <Package className="w-4 h-4" aria-hidden="true" />
                  <span>{lang === 'hi' ? 'मटेरियल कैटलॉग खोलें' : 'Browse Materials Catalog'}</span>
                </Link>
                <Link
                  to="/estimator"
                  onClick={closeDrawer}
                  className="h-11 px-4 rounded-md border border-line-strong hover:bg-muted bg-surface text-ink font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors"
                >
                  <Calculator className="w-4 h-4 text-brand-red" aria-hidden="true" />
                  <span>
                    {lang === 'hi' ? 'क्वांटिटी एस्टिमेटर खोलें' : 'Open Quantity Estimator'}
                  </span>
                </Link>
              </div>
            </div>
          ) : (
            <>
              <div className="space-y-3">
                {items.map((item) => (
                  <div
                    key={item.id}
                    className="p-3.5 rounded-md border border-line-subtle bg-canvas space-y-3"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <div className="font-display font-semibold text-sm text-ink leading-snug">
                          {t(item.name)}
                        </div>
                        {item.hsnCode && (
                          <span className="font-mono text-[11px] text-ink-tertiary tabular-nums">
                            HSN {item.hsnCode}
                          </span>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => removeItem(item.id)}
                        className="h-7 w-7 rounded-md hover:bg-red-50 text-ink-tertiary hover:text-brand-red inline-flex items-center justify-center shrink-0 cursor-pointer"
                        aria-label={`Remove ${item.name.en}`}
                      >
                        <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>

                    <div className="flex items-center justify-between gap-2">
                      <div className="inline-flex items-center rounded-md border border-line-subtle bg-surface">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="h-8 w-8 inline-flex items-center justify-center text-ink hover:bg-muted rounded-l-md cursor-pointer"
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
                          className="w-14 h-8 text-center font-mono font-semibold text-xs text-ink bg-transparent border-x border-line-subtle focus:outline-none tabular-nums"
                        />
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="h-8 w-8 inline-flex items-center justify-center text-ink hover:bg-muted rounded-r-md cursor-pointer"
                          aria-label={`Increase quantity of ${item.name.en}`}
                        >
                          <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </div>

                      <select
                        value={item.unit}
                        onChange={(e) => updateUnit(item.id, e.target.value)}
                        aria-label={`Unit for ${item.name.en}`}
                        className="h-8 px-2.5 rounded-md border border-line-subtle bg-surface text-xs font-semibold text-ink"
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

              {/* Dispatch & Timeline Dropdowns + Customer Info */}
              <div className="pt-3 border-t border-line-subtle space-y-2.5">
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label
                      htmlFor="slip-dispatch"
                      className="block text-[11px] font-semibold text-ink-secondary mb-1"
                    >
                      {lang === 'hi' ? 'डिलीवरी माध्यम' : 'Fulfilment'}
                    </label>
                    <select
                      id="slip-dispatch"
                      value={dispatchType}
                      onChange={(e) => setDispatchType(e.target.value)}
                      className="w-full h-9 px-2.5 rounded-md border border-line-subtle bg-surface text-xs font-medium text-ink"
                    >
                      <option value="Site Transport Required">Site Transport</option>
                      <option value="Dumper Unloading Required">Dumper Unloading</option>
                      <option value="Self Pickup at Store">Self Pickup</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="slip-timeline"
                      className="block text-[11px] font-semibold text-ink-secondary mb-1"
                    >
                      {lang === 'hi' ? 'समय-सीमा' : 'Timeline'}
                    </label>
                    <select
                      id="slip-timeline"
                      value={timeline}
                      onChange={(e) => setTimeline(e.target.value)}
                      className="w-full h-9 px-2.5 rounded-md border border-line-subtle bg-surface text-xs font-medium text-ink"
                    >
                      <option value="Immediate / Today">Immediate / Today</option>
                      <option value="Within 2–3 Days">Within 2–3 Days</option>
                      <option value="Within This Week">Within This Week</option>
                      <option value="Project Planning">Project Planning</option>
                    </select>
                  </div>
                </div>

                <input
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder={lang === 'hi' ? 'आपका नाम (वैकल्पिक)' : 'Your Name (optional)'}
                  className="corp-field"
                />
                <input
                  type="text"
                  value={siteLocation}
                  onChange={(e) => setSiteLocation(e.target.value)}
                  placeholder={
                    lang === 'hi'
                      ? 'गाँव / साइट का पता (जैसे सहसवान, पड़रिया)'
                      : 'Site / Village Location (optional)'
                  }
                  className="corp-field"
                />
              </div>
            </>
          )}
        </div>

        {/* Drawer Actions */}
        {items.length > 0 && (
          <div className="p-4 border-t border-line-subtle bg-muted space-y-2.5 shrink-0">
            <a
              href={buildWhatsAppUrl(formatRequirementText())}
              target="_blank"
              rel="noopener noreferrer"
              className="h-11 w-full rounded-md bg-brand-red hover:bg-brand-redHover text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors"
            >
              <MessageSquare className="w-4 h-4" aria-hidden="true" />
              <span>
                {lang === 'hi'
                  ? 'व्हाट्सएप पर पूरी सूची भेजें'
                  : 'Send Requirement Slip on WhatsApp'}
              </span>
            </a>

            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={handleCopySlip}
                className="h-9 rounded-md border border-line-strong bg-surface hover:bg-canvas text-ink font-medium text-xs inline-flex items-center justify-center gap-1.5 cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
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
                className="h-9 rounded-md border border-line-strong bg-surface hover:bg-canvas text-ink font-medium text-xs inline-flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{lang === 'hi' ? 'प्रिंट' : 'Print'}</span>
              </button>

              <button
                type="button"
                onClick={clearItems}
                className="h-9 rounded-md border border-line-subtle bg-surface hover:bg-red-50 text-ink-secondary hover:text-brand-red font-medium text-xs inline-flex items-center justify-center gap-1.5 cursor-pointer"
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
