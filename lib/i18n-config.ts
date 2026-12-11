export const LOCALES = ['en', 'cs', 'de', 'it'] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = 'en';
export const isLocale = (s: string): s is Locale => (LOCALES as readonly string[]).includes(s);

/** Languages shown in the selector. Only those in LOCALES are live; the rest read "Translation to come". */
export const LANGUAGE_MENU: { code: string; label: string; locale?: Locale }[] = [
  { code: 'EN', label: 'EN', locale: 'en' },
  { code: 'CZ', label: 'CZ', locale: 'cs' },
  { code: 'DE', label: 'DE', locale: 'de' },   // 11 Dec 2026
  { code: 'IT', label: 'IT', locale: 'it' },   // 11 Dec 2026
  // More languages later (Nini wants many). Hidden for now, Sophia 26 Nov 2026:
  // { code: 'ES', label: 'ES' }, { code: 'FR', label: 'FR' },
  // { code: 'GR', label: 'GR' }, { code: 'RU', label: 'RU' }, { code: 'JA', label: 'JA' },
];
