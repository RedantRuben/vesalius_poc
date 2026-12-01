'use client';

import { isValidElement, useCallback, useMemo } from 'react';
import { useLocale } from 'next-intl';
import { useSpecialty } from '@/lib/specialty';
import type { SiteLocale, TailoredId } from '@/lib/disciplines';
import common from './translations/common.json';
import { DEMO_TRANSLATIONS } from './translations/catalogs';

export type DemoTranslations = Record<string, { en: string; fr: string }>;

// These values identify actors, records and controls; they are not display copy.
const IDENTIFIERS = new Set(['who', 'from', 'name', 'initials', 'dob', 'channel', 'status', 'tone', 'color', 'background', 'icon', 'active', 'id', 'key', 'role', 'src', 'href', 'className', 'bodyClassName', 'locale']);

export function translateDemoText(value: string, locale: SiteLocale, specialty: TailoredId | null): string {
  if (locale === 'nl') return value;
  const key = value.trim();
  const domain: DemoTranslations | undefined = specialty ? DEMO_TRANSLATIONS[specialty] : undefined;
  const translation = domain?.[key]?.[locale] ?? (common as DemoTranslations)[key]?.[locale];
  return translation === undefined ? value : value.replace(key, () => translation);
}

export function localizeDemoCopy<T>(value: T, translate: (text: string) => string): T {
  const walk = (item: unknown): unknown => {
    if (typeof item === 'string') return translate(item);
    if (Array.isArray(item)) return item.map(walk);
    if (item && typeof item === 'object' && !isValidElement(item) && Object.getPrototypeOf(item) === Object.prototype) {
      return Object.fromEntries(Object.entries(item).map(([key, child]) => IDENTIFIERS.has(key) ? [key, child] : [translate(key), walk(child)]));
    }
    return item;
  };
  return walk(value) as T;
}

export function useDemoText() {
  const activeLocale = useLocale();
  const locale: SiteLocale = activeLocale === 'nl' || activeLocale === 'fr' ? activeLocale : 'en';
  const { tailored } = useSpecialty();
  return useCallback((value: string) => translateDemoText(value, locale, tailored), [locale, tailored]);
}

export function useDemoCopy<T>(copy: T): T {
  const translate = useDemoText();
  return useMemo(() => localizeDemoCopy(copy, translate), [copy, translate]);
}
