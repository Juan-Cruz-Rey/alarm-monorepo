/**
 * i18n types
 */

export interface I18nConfig {
  languages: Record<string, LanguageInfo>;
  defaultLanguage: string;
}

export interface LanguageInfo {
  name: string; // English name
  nativeName: string; // Native name (e.g., "Español")
  direction?: 'ltr' | 'rtl'; // Text direction, default 'ltr'
}

export type TranslationKey = string;

export interface UITranslations {
  [key: string]: string | UITranslations;
}
