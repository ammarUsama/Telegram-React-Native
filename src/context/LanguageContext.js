import React, { createContext, useContext } from 'react';
import { translations } from '../i18n/translations';

const LanguageContext = createContext(null);
const value = { language: 'en', isRTL: false, t: key => translations.en[key] || key };
export function LanguageProvider({ children }) {
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}
export function useLanguage() { return useContext(LanguageContext); }
