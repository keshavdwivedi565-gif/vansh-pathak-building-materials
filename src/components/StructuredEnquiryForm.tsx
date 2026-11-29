import { useState, useEffect, useMemo } from 'react';
import { MessageSquare, Phone, Copy, Check, FileText, X } from 'lucide-react';
import { BUSINESS_INFO, buildWhatsAppUrl } from '../data/businessData';
import { useLanguage } from '../context/LanguageContext';
import { useParchi } from '../context/ParchiContext';

export const ENQUIRY_DIVISIONS = [
  {
    id: 'cement',
    en: 'Authorized Cement Dealership (HSN 2523)',
    hi: 'अधिकृत सीमेंट डीलरशिप (HSN 2523)',
    items: [
      'Wonder Cement (Authorized Dealership)',
      'UltraTech Cement (Authorized Dealership)',
      'Wonder & UltraTech — Compare / Guidance',
      'Portland Cement',
      'Slag Cement',
      'Calcium Aluminate Cement',
    ],
  },
  {
    id: 'steel',
    en: 'Steel Bars, Angles & Iron Rods (HSN 7214)',
    hi: 'स्टील बार्स, एंगल व सरिया (HSN 7214)',
    items: [
      'Iron Rods (Sariya)',
      'Hot Rolled Bars',
      'Hot Rolled Steel Angle Bar',
      'Combined Structural Steel Requirement',
    ],
  },
  {
    id: 'wires',
    en: 'GI & Stainless Steel Wires (HSN 7217)',
    hi: 'जीआई एवं स्टेनलेस स्टील तार (HSN 7217)',
    items: [
      'Galvanized Iron Wire (GI Wire)',
      'GI Stay Wire',
      'Iron Wire (Binding Wire)',
      'Stainless Steel Wire',
      'Steel Wire',
    ],
  },
  {
    id: 'aggregates',
    en: 'Crushed Stone & Pebbles (HSN 2517)',
    hi: 'क्रश्ड स्टोन (गिट्टी) व पेबल्स (HSN 2517)',
    items: ['Crushed Stone (Gitti)', 'Pebbles', 'Pebble Stone', 'Stone & Pebbles Combined'],
  },
  {
    id: 'fasteners',
    en: 'Bolts, Nuts & Screws (HSN 7318)',
    hi: 'बोल्ट, नट एवं स्क्रू (HSN 7318)',
    items: [
      'Iron Bolt & Iron Nut',
      'Steel Bolt',
      'Iron Screw',
      'Steel Screws',
      'Assorted Fasteners & Hardware',
    ],
  },
  {
    id: 'transport',
    en: 'Material Transport Services',
    hi: 'मटेरियल ट्रांसपोर्ट सेवाएँ',
    items: [
      'Building Material Site Transport',
      'Bulk Aggregate / Dumper Unloading Support',
      'Cement & Steel Coordinated Dispatch',
    ],
  },
  {
    id: 'grains',
    en: 'Grains Trading Agency',
    hi: 'अनाज ट्रेडिंग एजेंसी',
    items: [
      'Agricultural Grain Selling Enquiry',
      'Agricultural Grain Buying / Trade Enquiry',
      'Direct Agency Consultation',
    ],
  },
  {
    id: 'project',
    en: 'Complete House / Multi-Item Project Supply',
    hi: 'संपूर्ण भवन / मल्टी-आइटम प्रोजेक्ट सप्लाई',
    items: [
      'Cement + Sariya + Crushed Stone Package',
      'Complete Home Construction Materials',
      'Contractor / Institutional Project Supply',
    ],
  },
] as const;

const BUYER_TYPES = [
  { en: 'Individual Home Builder / Family Residence', hi: 'व्यक्तिगत घर निर्माता' },
  { en: 'Civil Contractor / Mason (Rajmistri)', hi: 'सिविल ठेकेदार / राजमिस्त्री' },
  { en: 'Fabrication / Hardware Workshop', hi: 'फैब्रिकेशन / हार्डवेयर वर्कशॉप' },
  { en: 'Commercial / Institutional Construction', hi: 'व्यावसायिक / संस्थागत निर्माण' },
  { en: 'Farmer / Agricultural Grain Trader', hi: 'किसान / अनाज व्यापारी' },
];

const SCALE_OPTIONS = [
  { en: 'Retail / Small Site Requirement', hi: 'खुदरा / छोटी आवश्यकता' },
  { en: 'Medium Site Batch (Standard Lot)', hi: 'मध्यम साइट बैच' },
  { en: 'Bulk / Full Load Requirement', hi: 'थोक / फुल लोड आवश्यकता' },
  { en: 'Need Proprietor Consultation on Quantity', hi: 'मात्रा पर परामर्श चाहिए' },
];

const DISPATCH_OPTIONS = [
  { en: 'Site Transport Required', hi: 'साइट ट्रांसपोर्ट आवश्यक है' },
  { en: 'Bulk Dumper Unloading Required', hi: 'बल्क डंपर अनलोडिंग आवश्यक है' },
  { en: 'Self Pickup from Dehgawan Store / Yard', hi: 'देहगवां स्टोर से स्वयं पिकअप' },
  { en: 'In-Person Store Visit & Discussion', hi: 'स्टोर विज़िट एवं चर्चा' },
];

const TIMELINE_OPTIONS = [
  { en: 'Immediate / Today', hi: 'तुरंत / आज' },
  { en: 'Within 2–3 Days', hi: '2–3 दिनों के भीतर' },
  { en: 'Within This Week', hi: 'इस सप्ताह के भीतर' },
  { en: 'Upcoming Project Planning', hi: 'आगामी प्रोजेक्ट प्लानिंग' },
];

interface StructuredEnquiryFormProps {
  defaultDivision?: string;
  defaultProduct?: string;
  compact?: boolean;
  idPrefix?: string;
}

export function StructuredEnquiryForm({
  defaultDivision = 'cement',
  defaultProduct,
  compact = false,
  idPrefix = 'enq',
}: StructuredEnquiryFormProps) {
  const { lang } = useLanguage();

  const [divisionId, setDivisionId] = useState<string>(defaultDivision);
  const currentDivision = useMemo(
    () => ENQUIRY_DIVISIONS.find((d) => d.id === divisionId) ?? ENQUIRY_DIVISIONS[0],
    [divisionId]
  );

  const [selectedItem, setSelectedItem] = useState<string>(
    defaultProduct || currentDivision.items[0]
  );
  const [buyerType, setBuyerType] = useState<string>(BUYER_TYPES[0].en);
  const [scale, setScale] = useState<string>(SCALE_OPTIONS[1].en);
  const [dispatchMode, setDispatchMode] = useState<string>(DISPATCH_OPTIONS[0].en);
  const [timeline, setTimeline] = useState<string>(TIMELINE_OPTIONS[1].en);
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [siteLocation, setSiteLocation] = useState('');
  const [notes, setNotes] = useState('');
  const [showPreview, setShowPreview] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setDivisionId(defaultDivision);
  }, [defaultDivision]);

  useEffect(() => {
    if (defaultProduct) {
      setSelectedItem(defaultProduct);
    } else {
      const div = ENQUIRY_DIVISIONS.find((d) => d.id === divisionId) ?? ENQUIRY_DIVISIONS[0];
      setSelectedItem(div.items[0]);
    }
  }, [divisionId, defaultProduct]);

  const formattedMessage = useMemo(() => {
    const lines = [
      `Namaste ${BUSINESS_INFO.proprietor} ji (${BUSINESS_INFO.name}),`,
      `Structured Business Enquiry:`,
      `• Division: ${currentDivision.en}`,
      `• Material / Service: ${selectedItem}`,
      `• Buyer Profile: ${buyerType}`,
      `• Requirement Scale: ${scale}`,
      `• Fulfilment Mode: ${dispatchMode}`,
      `• Timeline: ${timeline}`,
      customerName.trim() ? `• Name: ${customerName.trim()}` : '',
      customerPhone.trim() ? `• Contact Phone: ${customerPhone.trim()}` : '',
      siteLocation.trim() ? `• Site / Village: ${siteLocation.trim()}` : '',
      notes.trim() ? `• Specific Notes: ${notes.trim()}` : '',
    ].filter(Boolean);
    return lines.join('\n');
  }, [
    currentDivision.en,
    selectedItem,
    buyerType,
    scale,
    dispatchMode,
    timeline,
    customerName,
    customerPhone,
    siteLocation,
    notes,
  ]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(formattedMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard failures
    }
  };

  return (
    <div className="space-y-4">
      <div className={`grid grid-cols-1 ${compact ? 'gap-3.5' : 'sm:grid-cols-2 gap-4'}`}>
        {/* Dropdown 1: Business Division */}
        <div>
          <label
            htmlFor={`${idPrefix}-division`}
            className="block text-xs font-semibold text-ink mb-1.5"
          >
            {lang === 'hi' ? '1. विभाग / श्रेणी चुनें' : '1. Business Division / Category'}
          </label>
          <select
            id={`${idPrefix}-division`}
            value={divisionId}
            onChange={(e) => setDivisionId(e.target.value)}
            className="corp-field font-medium"
          >
            {ENQUIRY_DIVISIONS.map((div) => (
              <option key={div.id} value={div.id}>
                {lang === 'hi' ? div.hi : div.en}
              </option>
            ))}
          </select>
        </div>

        {/* Dropdown 2: Cascading Product / Service */}
        <div>
          <label
            htmlFor={`${idPrefix}-item`}
            className="block text-xs font-semibold text-ink mb-1.5"
          >
            {lang === 'hi' ? '2. उत्पाद / ब्रांड / सेवा' : '2. Specific Material / Brand'}
          </label>
          <select
            id={`${idPrefix}-item`}
            value={selectedItem}
            onChange={(e) => setSelectedItem(e.target.value)}
            className="corp-field font-medium"
          >
            {defaultProduct &&
              !currentDivision.items.includes(defaultProduct as never) && (
                <option value={defaultProduct}>{defaultProduct}</option>
              )}
            {currentDivision.items.map((it) => (
              <option key={it} value={it}>
                {it}
              </option>
            ))}
          </select>
        </div>

        {/* Dropdown 3: Buyer Type */}
        <div>
          <label
            htmlFor={`${idPrefix}-buyer`}
            className="block text-xs font-semibold text-ink mb-1.5"
          >
            {lang === 'hi' ? '3. ग्राहक / कार्य प्रकार' : '3. Buyer / Project Profile'}
          </label>
          <select
            id={`${idPrefix}-buyer`}
            value={buyerType}
            onChange={(e) => setBuyerType(e.target.value)}
            className="corp-field"
          >
            {BUYER_TYPES.map((bt) => (
              <option key={bt.en} value={bt.en}>
                {lang === 'hi' ? bt.hi : bt.en}
              </option>
            ))}
          </select>
        </div>

        {/* Dropdown 4: Requirement Scale */}
        <div>
          <label
            htmlFor={`${idPrefix}-scale`}
            className="block text-xs font-semibold text-ink mb-1.5"
          >
            {lang === 'hi' ? '4. अनुमानित आवश्यकता स्तर' : '4. Requirement Scale'}
          </label>
          <select
            id={`${idPrefix}-scale`}
            value={scale}
            onChange={(e) => setScale(e.target.value)}
            className="corp-field"
          >
            {SCALE_OPTIONS.map((sc) => (
              <option key={sc.en} value={sc.en}>
                {lang === 'hi' ? sc.hi : sc.en}
              </option>
            ))}
          </select>
        </div>

        {/* Dropdown 5: Dispatch / Fulfilment Mode */}
        <div>
          <label
            htmlFor={`${idPrefix}-dispatch`}
            className="block text-xs font-semibold text-ink mb-1.5"
          >
            {lang === 'hi' ? '5. डिलीवरी / पिकअप माध्यम' : '5. Transport / Pickup Mode'}
          </label>
          <select
            id={`${idPrefix}-dispatch`}
            value={dispatchMode}
            onChange={(e) => setDispatchMode(e.target.value)}
            className="corp-field"
          >
            {DISPATCH_OPTIONS.map((dp) => (
              <option key={dp.en} value={dp.en}>
                {lang === 'hi' ? dp.hi : dp.en}
              </option>
            ))}
          </select>
        </div>

        {/* Dropdown 6: Timeline */}
        <div>
          <label
            htmlFor={`${idPrefix}-timeline`}
            className="block text-xs font-semibold text-ink mb-1.5"
          >
            {lang === 'hi' ? '6. कब आवश्यक है' : '6. Requirement Timeline'}
          </label>
          <select
            id={`${idPrefix}-timeline`}
            value={timeline}
            onChange={(e) => setTimeline(e.target.value)}
            className="corp-field"
          >
            {TIMELINE_OPTIONS.map((tl) => (
              <option key={tl.en} value={tl.en}>
                {lang === 'hi' ? tl.hi : tl.en}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Contact & Site Details */}
      <div className={`grid grid-cols-1 ${compact ? 'gap-3' : 'sm:grid-cols-3 gap-3.5'} pt-1`}>
        <div>
          <label
            htmlFor={`${idPrefix}-name`}
            className="block text-xs font-semibold text-ink mb-1"
          >
            {lang === 'hi' ? 'आपका नाम' : 'Your Name'}
          </label>
          <input
            id={`${idPrefix}-name`}
            type="text"
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
            placeholder={lang === 'hi' ? 'नाम दर्ज करें' : 'Full name'}
            className="corp-field"
          />
        </div>

        <div>
          <label
            htmlFor={`${idPrefix}-phone`}
            className="block text-xs font-semibold text-ink mb-1"
          >
            {lang === 'hi' ? 'मोबाइल नंबर (वैकल्पिक)' : 'Phone Number (Optional)'}
          </label>
          <input
            id={`${idPrefix}-phone`}
            type="tel"
            value={customerPhone}
            onChange={(e) => setCustomerPhone(e.target.value)}
            placeholder={lang === 'hi' ? '10-अंकीय नंबर' : '+91 XXXXX XXXXX'}
            className="corp-field font-mono tabular-nums"
          />
        </div>

        <div>
          <label
            htmlFor={`${idPrefix}-loc`}
            className="block text-xs font-semibold text-ink mb-1"
          >
            {lang === 'hi' ? 'साइट / गाँव / शहर' : 'Site / Village / Town'}
          </label>
          <input
            id={`${idPrefix}-loc`}
            type="text"
            value={siteLocation}
            onChange={(e) => setSiteLocation(e.target.value)}
            placeholder={lang === 'hi' ? 'जैसे सहसवान, पड़रिया, बदायूँ' : 'e.g. Sahaswan, Budaun'}
            className="corp-field"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor={`${idPrefix}-notes`}
          className="block text-xs font-semibold text-ink mb-1"
        >
          {lang === 'hi'
            ? 'विशिष्ट मात्रा / अतिरिक्त विवरण (वैकल्पिक)'
            : 'Quantity Details / Specific Remarks (Optional)'}
        </label>
        <textarea
          id={`${idPrefix}-notes`}
          rows={compact ? 2 : 3}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder={
            lang === 'hi'
              ? 'आवश्यक बैग, क्विंटल, साइज या अन्य जानकारी यहाँ लिखें...'
              : 'Mention approximate bags, quintals, rod sizes, or transport remarks...'
          }
          className="corp-textarea"
        />
      </div>

      {/* Collapsible Structured Enquiry Preview */}
      <div className="border border-line-subtle rounded-md bg-canvas px-3.5 py-2.5">
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => setShowPreview((p) => !p)}
            className="text-xs font-semibold text-ink-secondary hover:text-ink inline-flex items-center gap-1.5 cursor-pointer"
          >
            <FileText className="w-3.5 h-3.5 text-brand-red" aria-hidden="true" />
            <span>
              {showPreview
                ? lang === 'hi'
                  ? 'संदेश प्रीव्यू छिपाएँ'
                  : 'Hide Enquiry Summary'
                : lang === 'hi'
                  ? 'तैयार संदेश प्रीव्यू देखें'
                  : 'Preview Structured Enquiry'}
            </span>
          </button>

          <button
            type="button"
            onClick={handleCopy}
            className="text-xs font-semibold text-brand-red hover:underline inline-flex items-center gap-1 cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
                <span>{lang === 'hi' ? 'कॉपी हुआ' : 'Copied'}</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{lang === 'hi' ? 'कॉपी करें' : 'Copy Text'}</span>
              </>
            )}
          </button>
        </div>

        {showPreview && (
          <pre className="mt-2.5 pt-2.5 border-t border-line-subtle text-xs text-ink-secondary whitespace-pre-wrap font-sans leading-relaxed animate-view-enter">
            {formattedMessage}
          </pre>
        )}
      </div>

      {/* Executive Action Row */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 pt-1">
        <a
          href={buildWhatsAppUrl(formattedMessage)}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 h-11 px-5 rounded-md bg-brand-red hover:bg-brand-redHover text-white font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors"
        >
          <MessageSquare className="w-4 h-4" aria-hidden="true" />
          <span>
            {lang === 'hi'
              ? 'व्हाट्सएप पर आधिकारिक पूछताछ भेजें'
              : 'Send Structured Enquiry via WhatsApp'}
          </span>
        </a>

        <a
          href={`tel:+91${BUSINESS_INFO.phoneRaw}`}
          className="h-11 px-5 rounded-md border border-line-strong hover:bg-muted bg-surface text-ink font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors shrink-0"
        >
          <Phone className="w-4 h-4 text-brand-red" aria-hidden="true" />
          <span className="font-mono tabular-nums">{BUSINESS_INFO.phoneDisplay}</span>
        </a>
      </div>
    </div>
  );
}

/**
 * Global Slide-Over Business Enquiry Desk with true 260ms In & Out Transitions.
 */
export function EnquiryDrawer() {
  const { enquiryOpen, enquiryPreset, closeEnquiry } = useParchi();
  const { lang } = useLanguage();
  const [rendered, setRendered] = useState(enquiryOpen);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (enquiryOpen) {
      setRendered(true);
      const raf = window.requestAnimationFrame(() => setVisible(true));
      return () => window.cancelAnimationFrame(raf);
    }
    setVisible(false);
    const timer = window.setTimeout(() => setRendered(false), 260);
    return () => window.clearTimeout(timer);
  }, [enquiryOpen]);

  useEffect(() => {
    if (!enquiryOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeEnquiry();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [enquiryOpen, closeEnquiry]);

  if (!rendered) return null;

  return (
    <div
      className={`fixed inset-0 z-50 flex justify-end bg-black/40 backdrop-blur-sm drawer-backdrop ${
        visible ? 'drawer-backdrop-in' : 'drawer-backdrop-out'
      }`}
      role="dialog"
      aria-modal="true"
      aria-label="Direct Business Enquiry Desk"
    >
      <button
        type="button"
        onClick={closeEnquiry}
        className="flex-1 cursor-default"
        aria-label="Close Business Enquiry backdrop"
      />

      <div
        className={`relative w-full max-w-lg bg-surface text-ink h-full shadow-sheet border-l border-line-subtle flex flex-col drawer-panel ${
          visible ? 'drawer-panel-in' : 'drawer-panel-out'
        }`}
      >
        <div className="h-1 w-full flex shrink-0" aria-hidden="true">
          <div className="w-2/3 bg-brand-red" />
          <div className="w-1/3 bg-brand-yellow" />
        </div>

        <div className="px-5 py-4 border-b border-line-subtle flex items-center justify-between gap-3 shrink-0">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-wider text-brand-red block">
              {BUSINESS_INFO.name} • GSTIN {BUSINESS_INFO.gstin}
            </span>
            <h2 className="font-display font-bold text-lg text-ink">
              {lang === 'hi' ? 'प्रत्यक्ष व्यापारिक पूछताछ डेस्क' : 'Direct Business Enquiry Desk'}
            </h2>
          </div>

          <button
            type="button"
            onClick={closeEnquiry}
            className="h-9 w-9 rounded-md border border-line-subtle hover:bg-muted text-ink inline-flex items-center justify-center shrink-0 cursor-pointer"
            aria-label="Close Business Enquiry Desk"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5">
          <StructuredEnquiryForm
            defaultDivision={enquiryPreset?.division || 'cement'}
            defaultProduct={enquiryPreset?.productName}
            compact
            idPrefix="drawer-enq"
          />
        </div>
      </div>
    </div>
  );
}
