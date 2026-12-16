// Languages, URLs and the strings used by the header, footer and layout.
// English lives at the root (/about/), Swedish under /sv/ (/sv/about/).
import en from './ui/en.json';
import sv from './ui/sv.json';

export type Locale = 'en' | 'sv';
export type ShellStrings = typeof en;

export const VALID_LOCALES: Locale[] = ['en', 'sv'];

export const shellUi: Record<Locale, ShellStrings> = { en, sv };

/** Maps a locale to the [...lang] route param (undefined for the default English). */
export function langParam(locale: Locale): string | undefined {
  return locale === 'en' ? undefined : locale;
}

/** Resolves the [...lang] route param back to a Locale. Anything non-'sv' → 'en'. */
export function paramToLocale(param: unknown): Locale {
  return param === 'sv' ? 'sv' : 'en';
}

export function isValidLocale(lang: string): lang is Locale {
  return VALID_LOCALES.includes(lang as Locale);
}

/** Builds a site-absolute path (no base) for a locale: '/about/' or '/sv/about/'. */
export function localePath(locale: Locale, path: string = '/'): string {
  const p = path.startsWith('/') ? path : '/' + path;
  return locale === 'en' ? p : `/sv${p}`;
}

/** Returns static paths for all locales — use in getStaticPaths(). */
export function localePaths() {
  return VALID_LOCALES.map((locale) => ({ params: { lang: langParam(locale) } }));
}

/** The same page in another language: strips any /sv prefix, then adds the target's. */
export function getAlternateUrl(currentPath: string, targetLocale: Locale): string {
  const stripped = currentPath.replace(/^\/sv(?=\/|$)/, '') || '/';
  return localePath(targetLocale, stripped);
}

/** Prepend the Astro base path to an absolute path. English is default — `/en/...` is collapsed to `/...`. */
export function url(path: string): string {
  const base = import.meta.env.BASE_URL;
  const stripped = path.replace(/^\/en(?=\/|$)/, '') || '/';
  return base + stripped.replace(/^\//, '');
}

/** Looks up a dotted key in a set of strings; returns the key itself when it is missing. */
export function lookup(strings: unknown, key: string): string {
  let value: unknown = strings;
  for (const k of key.split('.')) value = (value as Record<string, unknown>)?.[k];
  return (value as string) ?? key;
}

export function getUi(locale: Locale): ShellStrings {
  return shellUi[locale];
}

export function t(locale: Locale, key: string): string {
  return lookup(shellUi[locale], key);
}
