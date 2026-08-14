import { createContext, useContext, useMemo, type ReactNode } from 'react';
import { copy, type Copy, type Lang } from './i18n';

type LanguageValue = { lang: Lang; t: Copy };

const LanguageContext = createContext<LanguageValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  // The language toggle is off — English only. The plumbing stays intact so
  // re-enabling it is a one-line change (make this a useState and expose a
  // setter). The unused `tl` object is tree-shaken from the bundle.
  const lang: Lang = 'en';

  const value = useMemo<LanguageValue>(() => ({ lang, t: copy[lang] }), [lang]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage(): LanguageValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used inside a LanguageProvider');
  return ctx;
}

export function useT(): Copy {
  return useLanguage().t;
}
