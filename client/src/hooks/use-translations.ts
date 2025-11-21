import { useState, useEffect } from 'react';
import { Language, getTranslation } from '@/lib/translations';

export function useTranslations() {
  const [language, setLanguage] = useState<Language>(() => {
    const saved = localStorage.getItem('communisync-language');
    return (saved as Language) || 'en';
  });

  useEffect(() => {
    localStorage.setItem('communisync-language', language);
    // Set document language for proper text rendering
    document.documentElement.lang = language;
    // Set direction for RTL languages
    if (language === 'ar') {
      document.documentElement.dir = 'rtl';
    } else {
      document.documentElement.dir = 'ltr';
    }
  }, [language]);

  const t = (key: string) => getTranslation(language, key);

  return { language, setLanguage, t };
}
