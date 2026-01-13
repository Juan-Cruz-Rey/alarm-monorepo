import type { AlternateLanguage } from '../types';

/**
 * Generate alternate language links for hreflang tags
 */
export function getAlternateLanguages(
  path: string,
  currentLang: string,
  languages: string[],
  domain: string,
  defaultLanguage: string
): AlternateLanguage[] {
  return languages
    .filter(lang => lang !== currentLang)
    .map(lang => ({
      lang,
      url: `https://${domain}${getLocalizedPath(path, lang, defaultLanguage)}`,
    }));
}

/**
 * Get localized path for a language
 * Default language doesn't have prefix
 */
export function getLocalizedPath(path: string, lang: string, defaultLanguage: string): string {
  if (lang === defaultLanguage) {
    return path;
  }

  // If path already starts with a language code, replace it
  const langPattern = /^\/[a-z]{2}(\/|$)/;
  if (langPattern.test(path)) {
    return path.replace(langPattern, `/${lang}$1`);
  }

  // Otherwise, prepend the language code
  return `/${lang}${path}`;
}

/**
 * Extract language from path
 */
export function getLangFromPath(path: string, languages: string[]): string | null {
  const match = path.match(/^\/([a-z]{2})(\/|$)/);
  if (match && languages.includes(match[1])) {
    return match[1];
  }
  return null;
}

/**
 * Remove language prefix from path
 */
export function removeLanguagePrefix(path: string): string {
  return path.replace(/^\/[a-z]{2}(\/|$)/, '$1') || '/';
}
