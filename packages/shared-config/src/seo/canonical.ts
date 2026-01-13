import type { ToolVertical } from '../types';

/**
 * Define which site is canonical for each vertical
 * This prevents duplicate content penalties from Google
 */
export const canonicalSites: Record<ToolVertical, string> = {
  alarm: 'sitio1.com',
  timer: 'sitio1.com',
  stopwatch: 'sitio3.com',
  countdown: 'sitio3.com',
  clock: 'sitio3.com',
  calculator: 'sitio2.com',
  worldClock: 'sitio3.com',
  weekNumber: 'sitio3.com',
};

/**
 * Get the canonical URL for a tool
 * If the current domain is the canonical site, return its own URL
 * Otherwise, point to the canonical site
 */
export function getCanonicalUrl(
  vertical: ToolVertical,
  currentDomain: string,
  path: string
): string {
  const canonicalDomain = canonicalSites[vertical] || currentDomain;
  return `https://${canonicalDomain}${path}`;
}

/**
 * Check if current site is the canonical site for a vertical
 */
export function isCanonicalSite(vertical: ToolVertical, currentDomain: string): boolean {
  return canonicalSites[vertical] === currentDomain;
}
