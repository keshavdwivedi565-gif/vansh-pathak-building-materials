import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ShieldCheck,
  Phone,
  MessageSquare,
  ArrowRight,
  Plus,
  Check,
  Calculator,
} from 'lucide-react';
import { PRODUCTS, BUSINESS_INFO } from '../data/businessData';
import { MEDIA_ASSETS } from '../data/mediaAssets';
import { useLanguage } from '../context/LanguageContext';
import { useParchi } from '../context/ParchiContext';
import { Reveal } from '../components/Reveal';

export function CementDealershipPage() {
  const { lang, t } = useLanguage();
  const { items: slipItems, addItem, openEnquiry } = useParchi();
  const [addedId, setAddedId] = useState<string | null>(null);

  const cementProducts = PRODUCTS.filter((p) => p.categorySlug === 'cement');

  const handleAdd = (product: (typeof PRODUCTS)[number]) => {
    addItem({
      id: product.id,
      name: product.name,
      hsnCode: product.hsnCode,
      unit: product.defaultUnit,
      allowedUnits: product.allowedUnits,
      quantity: 10,
    });
    setAddedId(product.id);
    window.setTimeout(() => {
      setAddedId((curr) => (curr === product.id ? null : curr));
    }, 1400);
  };

  return (
    <div className="bg-canvas pb-16">
      <section className="bg-surface border-b border-line-subtle py-10 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-red">
              <ShieldCheck className="w-4 h-4" aria-hidden="true" />
              <span>
                {lang === 'hi'
                  ? 'अधिकृत सीमेंट डीलरशिप • HSN 2523'
                  : 'Authorized Cement Dealership • HSN 2523'}
              </span>
            </div>

            <h1 className="font-display font-bold text-3xl sm:text-4xl lg:text-[2.7rem] text-ink leading-tight">
              {lang === 'hi'
                ? 'वंडर सीमेंट एवं अल्ट्राटेक सीमेंट के प्रमाणित डीलर'
                : 'Authenticated Dealers of Wonder Cement & UltraTech Cement'}
            </h1>

            <p className="text-base sm:text-[17px] text-ink-secondary leading-relaxed max-w-2xl">
              {lang === 'hi'
                ? 'वंश पाठक बिल्डिंग मटेरियल (प्रोप्राइटर: आशीर्वाद पाठक) वंडर सीमेंट और अल्ट्राटेक सीमेंट के प्रमाणित डीलर हैं, साथ ही कैल्शियम एल्युमिनेट सीमेंट, पोर्टलैंड सीमेंट एवं स्लैग सीमेंट (HSN 2523) की आपूर्ति करते हैं।'
                : 'Vansh Pathak Building Material (Proprietor: Ashirwad Pathak) is an authenticated and trusted dealer of Wonder Cement and UltraTech Cement, also supplying Calcium Aluminate Cement, Portland Cement, and Slag Cement (HSN 2523).'}
            </p>

            <div className="flex flex-wrap gap-3 pt-1">
              <button
                type="button"
                onClick={() => openEnquiry({ division: 'cement' })}
                className="h-11 px-5 rounded-md bg-brand-red hover:bg-brand-redHover text-white font-semibold text-sm inline-flex items-center gap-2 transition-colors cursor-pointer"
              >
                <MessageSquare className="w-4 h-4" aria-hidden="true" />
                <span>{lang === 'hi' ? 'सीमेंट पूछताछ फॉर्म खोलें' : 'Enquire About Cement'}</span>
              </button>

              <Link
                to="/estimator"
                className="h-11 px-5 rounded-md border border-line-strong hover:bg-muted bg-surface text-ink font-semibold text-sm inline-flex items-center gap-2 transition-colors"
              >
                <Calculator className="w-4 h-4 text-brand-red" aria-hidden="true" />
                <span>{lang === 'hi' ? 'सीमेंट बैग एस्टिमेटर' : 'Estimate Cement Bags'}</span>
              </Link>

              <a
                href={`tel:+91${BUSINESS_INFO.phoneRaw}`}
                className="h-11 px-4 rounded-md border border-line-subtle hover:bg-muted bg-canvas text-ink font-mono font-semibold text-sm inline-flex items-center gap-2 transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 text-brand-red" aria-hidden="true" />
                <span>{BUSINESS_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-lg overflow-hidden border border-line-strong aspect-[4/3] bg-muted shadow-card">
              <img
                src={MEDIA_ASSETS.cementSupply}
                alt="Authorized cement dealership stock"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 space-y-14">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="ui-card p-6 sm:p-8 border-l-4 border-l-brand-red space-y-3">
              <span className="text-xs font-bold uppercase tracking-wider text-brand-red block">
                {lang === 'hi' ? 'अधिकृत डीलर' : 'Authorized Dealer'}
              </span>
              <h2 className="font-display font-bold text-2xl text-ink">Wonder Cement</h2>
              <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
                {lang === 'hi'
                  ? 'आवासीय, व्यावसायिक एवं स्ट्रक्चरल निर्माण कार्यों हेतु प्रमाणित वंडर सीमेंट डीलरशिप आपूर्ति।'
                  : 'Authenticated Wonder Cement dealership supply for residential, commercial, and structural construction.'}
              </p>
              <button
                type="button"
                onClick={() =>
                  openEnquiry({
                    division: 'cement',
                    productName: 'Wonder Cement (Authorized Dealership)',
                  })
                }
                className="h-9 px-4 rounded-md bg-muted hover:bg-red-50 border border-line-subtle hover:border-red-200 text-xs font-semibold text-ink hover:text-brand-red transition-colors cursor-pointer"
              >
                {lang === 'hi' ? 'वंडर सीमेंट पूछताछ' : 'Enquire Wonder Cement'}
              </button>
            </div>

            <div className="ui-card p-6 sm:p-8 border-l-4 border-l-brand-yellow space-y-3">
              <span className="text-xs font-bold uppercase tracking-wider text-ink-secondary block">
                {lang === 'hi' ? 'अधिकृत डीलर' : 'Authorized Dealer'}
              </span>
              <h2 className="font-display font-bold text-2xl text-ink">UltraTech Cement</h2>
              <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
                {lang === 'hi'
                  ? 'नींव, आरसीसी ढांचे एवं सिविल निर्माण कार्यों हेतु प्रमाणित अल्ट्राटेक सीमेंट डीलरशिप आपूर्ति।'
                  : 'Authenticated UltraTech Cement dealership supply for foundations, RCC structures, and civil works.'}
              </p>
              <button
                type="button"
                onClick={() =>
                  openEnquiry({
                    division: 'cement',
                    productName: 'UltraTech Cement (Authorized Dealership)',
                  })
                }
                className="h-9 px-4 rounded-md bg-brand-yellowSoft hover:bg-brand-yellow border border-amber-300 text-xs font-semibold text-ink transition-colors cursor-pointer"
              >
                {lang === 'hi' ? 'अल्ट्राटेक पूछताछ' : 'Enquire UltraTech Cement'}
              </button>
            </div>
          </div>
        </Reveal>

        <div className="space-y-6">
          <div className="space-y-1">
            <span className="font-mono text-xs font-semibold text-brand-red">HSN 2523</span>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-ink">
              {lang === 'hi' ? 'संपूर्ण 5 सीमेंट उत्पाद' : 'Complete Cement Portfolio (5 Items)'}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {cementProducts.map((product, index) => {
              const inSlip = slipItems.find((it) => it.id === product.id);
              const isAdded = addedId === product.id;

              return (
                <Reveal key={product.id} delayMs={(index % 3) * 45}>
                  <div className="ui-card ui-card-interactive p-5 sm:p-6 h-full flex flex-col justify-between space-y-5">
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="font-mono text-ink-tertiary tabular-nums">
                          HSN {product.hsnCode}
                        </span>
                        {product.badge && (
                          <span className="px-2 py-0.5 rounded-sm bg-brand-yellowSoft border border-amber-300 text-ink font-semibold text-[11px]">
                            {t(product.badge)}
                          </span>
                        )}
                      </div>
                      <h3 className="font-display font-bold text-lg text-ink">{t(product.name)}</h3>
                      <p className="text-sm text-ink-secondary leading-relaxed">
                        {t(product.description)}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-line-subtle flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          openEnquiry({
                            division: 'cement',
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
                        onClick={() => handleAdd(product)}
                        className={`h-9 px-3 rounded-md border font-semibold text-xs inline-flex items-center justify-center gap-1 transition-colors cursor-pointer shrink-0 ${
                          isAdded
                            ? 'bg-emerald-600 border-emerald-600 text-white'
                            : 'bg-surface hover:bg-muted border-line-strong text-ink'
                        }`}
                      >
                        {isAdded ? (
                          <>
                            <Check className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>+10</span>
                          </>
                        ) : (
                          <>
                            <Plus className="w-3.5 h-3.5 text-brand-red" aria-hidden="true" />
                            <span>{inSlip ? `In Slip (${inSlip.quantity})` : '+10 Slip'}</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>

        <Reveal>
          <div className="ui-card overflow-hidden grid grid-cols-1 md:grid-cols-12 items-center">
            <div className="md:col-span-4 h-44 md:h-full bg-muted">
              <img
                src={MEDIA_ASSETS.transportLogistics}
                alt="Material transport vehicle"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="md:col-span-8 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
              <div className="space-y-1">
                <h3 className="font-display font-bold text-lg sm:text-xl text-ink">
                  {lang === 'hi'
                    ? 'सीमेंट के साथ समन्वित साइट ट्रांसपोर्ट उपलब्ध'
                    : 'Coordinated Site Transport Available With Cement Supply'}
                </h3>
                <p className="text-sm text-ink-secondary">
                  {BUSINESS_INFO.addressFull} • {BUSINESS_INFO.hoursEn}
                </p>
              </div>
              <Link
                to="/transport"
                className="h-10 px-4 rounded-md border border-line-strong hover:bg-muted text-ink font-semibold text-sm inline-flex items-center gap-2 shrink-0 transition-colors"
              >
                <span>{lang === 'hi' ? 'ट्रांसपोर्ट सेवाएँ' : 'Transport Division'}</span>
                <ArrowRight className="w-4 h-4 text-brand-red" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
