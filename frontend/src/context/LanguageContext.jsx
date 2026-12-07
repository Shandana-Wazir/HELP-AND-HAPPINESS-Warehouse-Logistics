import { createContext, useContext, useEffect, useState } from 'react';
import en from '../i18n/en';
import zh from '../i18n/zh';

const LanguageContext = createContext(null);

const DICTIONARIES = { en, zh };

export const LanguageProvider = ({ children }) => {
  const [lang, setLang] = useState(() => {
    try {
      const saved = window.sessionStorage.getItem('hh_lang');
      return saved === 'zh' ? 'zh' : 'en';
    } catch {
      return 'en';
    }
  });

  useEffect(() => {
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
    try {
      window.sessionStorage.setItem('hh_lang', lang);
    } catch {
      // Ignore storage errors in restricted contexts
    }
  }, [lang]);

  const toggleLang = () => {
    setLang((prev) => (prev === 'en' ? 'zh' : 'en'));
  };

  /**
   * Pick localized field from a MongoDB { en, zh } object.
   */
  const pick = (obj, fallback = '') => {
    if (!obj) return fallback;
    if (typeof obj === 'string') return obj;
    return obj[lang] || obj.en || obj.zh || fallback;
  };

  const t = DICTIONARIES[lang];

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang, t, pick }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return ctx;
};
