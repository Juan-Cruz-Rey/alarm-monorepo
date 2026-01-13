import type { UITranslations } from './types';

/**
 * Get translation from nested object using dot notation
 * Example: getTranslation(translations, 'nav.home') => 'Home'
 */
export function getTranslation(translations: UITranslations, key: string): string {
  const keys = key.split('.');
  let result: any = translations;

  for (const k of keys) {
    if (result && typeof result === 'object' && k in result) {
      result = result[k];
    } else {
      return key; // Return key if translation not found
    }
  }

  return typeof result === 'string' ? result : key;
}

/**
 * Create translation function for a specific language
 */
export function createTranslator(translations: UITranslations) {
  return (key: string): string => getTranslation(translations, key);
}

/**
 * Get browser preferred language
 */
export function getBrowserLanguage(availableLanguages: string[]): string | null {
  if (typeof window === 'undefined') return null;

  const browserLang = navigator.language.split('-')[0]; // 'en-US' => 'en'
  return availableLanguages.includes(browserLang) ? browserLang : null;
}
