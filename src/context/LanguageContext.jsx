import React, { createContext, useContext, useState } from 'react';
import { translations, t as translate } from '../data/translations';

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState('kn'); // Default: Kannada

  const toggleLang = () => setLang(prev => prev === 'kn' ? 'en' : 'kn');

  // Convenience: t('nav.home') → translated string
  const t = (key) => translate(key, lang);

  // Translate an object with kn/en keys directly
  const tObj = (obj) => {
    if (!obj) return '';
    return obj[lang] || obj.en || '';
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang, t, tObj }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLang() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLang must be used within LanguageProvider');
  return ctx;
}
