import React, { createContext, useContext, useEffect, useState } from 'react';

export type Language = 'en' | 'pa';

interface LanguageContextValue {
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
}

const STORAGE_KEY = 'sp_sandhu_honey_lang';

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

const DOCUMENT_TITLES: Record<Language, string> = {
  en: 'S.P. Sandhu Honey Bee Farm — Pure, Raw & Unprocessed Honey',
  pa: 'ਐਸ.ਪੀ. ਸੰਧੂ ਹਨੀ ਬੀ ਫਾਰਮ — 100% ਸ਼ੁੱਧ, ਕੱਚਾ ਅਤੇ ਬਿਨਾਂ ਪ੍ਰੋਸੈਸ ਸ਼ਹਿਦ',
};

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [language, setLanguage] = useState<Language>(() => {
    if (typeof window === 'undefined') return 'en';
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return saved === 'pa' ? 'pa' : 'en';
  });

  useEffect(() => {
    if (typeof window === 'undefined') return;
    window.localStorage.setItem(STORAGE_KEY, language);
    document.documentElement.lang = language === 'pa' ? 'pa' : 'en';
    document.title = DOCUMENT_TITLES[language];
  }, [language]);

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === 'en' ? 'pa' : 'en'));
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, toggleLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
};

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
}
