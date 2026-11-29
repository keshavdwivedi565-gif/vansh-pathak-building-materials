import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Phone, MessageSquare, ArrowRight, Plus, Check, Calculator } from 'lucide-react';
import { PRODUCTS, BUSINESS_INFO, buildWhatsAppUrl } from '../data/businessData';
import { MEDIA_ASSETS } from '../data/mediaAssets';
import { useLanguage } from '../context/LanguageContext';
import { useParchi } from '../context/ParchiContext';

export function CementDealershipPage() {
  const { lang, t } = useLanguage();
  const { items: slipItems, addItem } = useParchi();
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
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-brand-red">
              <ShieldCheck className="w-4 h-4" aria-hidden="true" />
              <span>
                {lang === 'hi'
                  ? 'अधिकृत सीमेंट डीलरशिप • HSN 2523'
                  : 'Authorized Cement Dealership • HSN 2523'}
              </span>
            </div>

            <h1 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-ink leading-tight">
              {lang === 'hi'
                ? 'वंडर सीमेंट एवं अल्ट्राटेक सीमेंट के प्रमाणित डीलर'
                : 'Authenticated Dealers of Wonder Cement & UltraTech Cement'}
            </h1>

            <p className="text-base sm:text-lg text-ink-secondary leading-relaxed max-w-2xl">
              {lang === 'hi'
                ? 'वंश पाठक बिल्डिंग मटेरियल (प्रोप्राइटर: आशीर्वाद पाठक) वंडर सीमेंट और अल्ट्राटेक सीमेंट के प्रमाणित डीलर हैं, साथ ही कैल्शियम एल्युमिनेट सीमेंट, पोर्टलैंड सीमेंट एवं स्लैग सीमेंट (HSN 2523) की आपूर्ति करते हैं।'
                : 'Vansh Pathak Building Material (Proprietor: Ashirwad Pathak) is an authenticated and trusted dealer of Wonder Cement and UltraTech Cement, also offering Calcium Aluminate Cement, Portland Cement, and Slag Cement (HSN 2523).'}
            </p>

            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                to="/estimator"
                className="h-12 px-6 rounded-xl bg-brand-red hover:bg-brand-redHover text-white font-semibold text-sm inline-flex items-center gap-2 transition-colors"
              >
                <Calculator className="w-4 h-4" aria-hidden="true" />
                <span>{lang === 'hi' ? 'सीमेंट बैग एस्टिमेटर' : 'Estimate Cement Bags'}</span>
              </Link>

              <a
                href={`tel:+91${BUSINESS_INFO.phoneRaw}`}
                className="h-12 px-6 rounded-xl border border-line-strong hover:bg-muted bg-surface text-ink font-semibold text-sm inline-flex items-center gap-2 transition-colors"
              >
                <Phone className="w-4 h-4 text-brand-red" aria-hidden="true" />
                <span className="font-mono tabular-nums">{BUSINESS_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl overflow-hidden border border-line-subtle aspect-[4/3] bg-muted shadow-card">
              <img
                src={MEDIA_ASSETS.cementSupply}
                alt="Cement dealership stock"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 space-y-14">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="ui-card p-6 sm:p-8 space-y-3">
            <div className="h-1 w-12 rounded-full bg-brand-red" aria-hidden="true" />
            <span className="text-xs font-semibold uppercase tracking-wider text-brand-red block">
              {lang === 'hi' ? 'अधिकृत डीलर' : 'Authorized Dealer'}
            </span>
            <h2 className="font-display font-bold text-2xl text-ink">Wonder Cement</h2>
            <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
              {lang === 'hi'
                ? 'आवासीय, व्यावसायिक एवं स्ट्रक्चरल निर्माण कार्यों हेतु प्रमाणित वंडर सीमेंट डीलरशिप आपूर्ति।'
                : 'Authenticated and trusted Wonder Cement dealership supply for residential, commercial, and structural construction.'}
            </p>
          </div>

          <div className="ui-card p-6 sm:p-8 space-y-3">
            <div className="h-1 w-12 rounded-full bg-brand-yellow" aria-hidden="true" />
            <span className="text-xs font-semibold uppercase tracking-wider text-ink-secondary block">
              {lang === 'hi' ? 'अधिकृत डीलर' : 'Authorized Dealer'}
            </span>
            <h2 className="font-display font-bold text-2xl text-ink">UltraTech Cement</h2>
            <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
              {lang === 'hi'
                ? 'नींव, आरसीसी ढांचे एवं सिविल निर्माण कार्यों हेतु प्रमाणित अल्ट्राटेक सीमेंट डीलरशिप आपूर्ति।'
                : 'Authenticated and trusted UltraTech Cement dealership supply for home building and civil works.'}
            </p>
          </div>
        </div>

        <div className="space-y-6">
          <div className="space-y-1">
            <span className="font-mono text-xs text-ink-secondary">HSN 2523</span>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-ink">
              {lang === 'hi' ? 'सभी 5 सीमेंट उत्पाद' : 'Complete Cement Range (5 Products)'}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {cementProducts.map((product) => {
              const inSlip = slipItems.find((it) => it.id === product.id);
              const isAdded = addedId === product.id;

              return (
                <div
                  key={product.id}
                  className="ui-card ui-card-interactive p-5 sm:p-6 flex flex-col justify-between space-y-5"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-mono text-ink-tertiary tabular-nums">
                        HSN {product.hsnCode}
                      </span>
                      {product.badge && (
                        <span className="px-2 py-0.5 rounded-md bg-brand-yellowSoft text-ink font-semibold text-[11px]">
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
                      onClick={() => handleAdd(product)}
                      className={`flex-1 h-10 px-3 rounded-lg font-semibold text-xs sm:text-sm inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                        isAdded
                          ? 'bg-emerald-600 text-white'
                          : 'bg-brand-red hover:bg-brand-redHover text-white'
                      }`}
                    >
                      {isAdded ? (
                        <>
                          <Check className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>{lang === 'hi' ? '+10 बैग जुड़े' : 'Added 10 Bags'}</span>
                        </>
                      ) : (
                        <>
                          <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>
                            {inSlip
                              ? `${lang === 'hi' ? 'पर्ची में' : 'In Slip'} (${inSlip.quantity})`
                              : lang === 'hi'
                                ? '+10 बैग पर्ची में जोड़ें'
                                : 'Add 10 Bags to Slip'}
                          </span>
                        </>
                      )}
                    </button>

                    <a
                      href={buildWhatsAppUrl(
                        `Namaste ${BUSINESS_INFO.proprietor} ji (${BUSINESS_INFO.name}), I would like to enquire about ${product.name.en}.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="h-10 w-10 rounded-lg border border-line-subtle hover:bg-muted bg-surface text-ink inline-flex items-center justify-center shrink-0 transition-colors"
                      aria-label={`WhatsApp enquiry for ${product.name.en}`}
                    >
                      <MessageSquare className="w-3.5 h-3.5 text-brand-red" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="ui-card p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div className="space-y-1">
            <h3 className="font-display font-bold text-lg sm:text-xl text-ink">
              {lang === 'hi'
                ? 'सीमेंट के साथ ट्रांसपोर्ट सुविधा भी उपलब्ध'
                : 'Material Transport Services Also Available'}
            </h3>
            <p className="text-sm text-ink-secondary">
              {BUSINESS_INFO.addressFull} • {BUSINESS_INFO.hoursEn}
            </p>
          </div>
          <Link
            to="/transport"
            className="h-11 px-5 rounded-xl border border-line-strong hover:bg-muted text-ink font-semibold text-sm inline-flex items-center gap-2 shrink-0 transition-colors"
          >
            <span>{lang === 'hi' ? 'ट्रांसपोर्ट सेवाएँ देखें' : 'Transport Services'}</span>
            <ArrowRight className="w-4 h-4 text-brand-red" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}
