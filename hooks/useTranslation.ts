import { useContext } from 'react';
import { LanguageContext } from '../context/LanguageContext';

export const useTranslation = () => {
  const context = useContext(LanguageContext);

  if (context === undefined) {
    throw new Error('useTranslation must be used within a LanguageProvider');
  }

  const { language, translations } = context;

  const t = (key: string): string => {
    return translations[language]?.[key] || key;
  };

  return { t, language, setLanguage: context.setLanguage };
};
