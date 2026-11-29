import { Link } from 'react-router-dom';
import { Home, Package } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export function NotFoundPage() {
  const { lang } = useLanguage();

  return (
    <div className="max-w-xl mx-auto px-4 py-20">
      <div className="ui-card p-8 sm:p-10 text-center space-y-4">
        <span className="inline-block px-2.5 py-0.5 rounded-sm bg-muted border border-line-subtle font-mono text-xs font-semibold text-ink">
          404
        </span>
        <h1 className="font-display font-bold text-2xl sm:text-3xl text-ink">
          {lang === 'hi' ? 'यह पृष्ठ उपलब्ध नहीं है' : 'Page Not Found'}
        </h1>
        <p className="text-sm text-ink-secondary leading-relaxed">
          {lang === 'hi'
            ? 'जिस पृष्ठ को आप खोज रहे हैं वह उपलब्ध नहीं है। होम या उत्पाद कैटलॉग पर वापस जाएँ।'
            : 'The requested page could not be found. Return to the home page or browse our catalog.'}
        </p>
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <Link
            to="/"
            className="h-10 px-5 rounded-md bg-brand-red hover:bg-brand-redHover text-white font-semibold text-sm inline-flex items-center gap-2 transition-colors"
          >
            <Home className="w-4 h-4" aria-hidden="true" />
            <span>{lang === 'hi' ? 'होम पेज' : 'Back to Home'}</span>
          </Link>
          <Link
            to="/materials"
            className="h-10 px-5 rounded-md border border-line-strong hover:bg-muted text-ink font-semibold text-sm inline-flex items-center gap-2 transition-colors"
          >
            <Package className="w-4 h-4 text-brand-red" aria-hidden="true" />
            <span>{lang === 'hi' ? 'उत्पाद देखें' : 'Browse Products'}</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
