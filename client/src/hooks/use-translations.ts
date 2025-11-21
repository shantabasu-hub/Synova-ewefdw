import { useState, useEffect } from 'react';
import { Language, getTranslation } from '@/lib/translations';

export function useTranslations() {
  const [language, setLanguage] = useState<Language>(() => {
    const saved = localStorage.getItem('communisync-language');
    return (saved as Language) || 'en';
  });

  useEffect(() => {
    localStorage.setItem('communisync-language', language);
  }, [language]);

  const t = (key: string) => getTranslation(language, key);

  return { language, setLanguage, t };
}
