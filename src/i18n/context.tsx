'use client';

import { createContext, useContext, useMemo } from 'react';

type Dictionary = Record<string, string>;
type I18nValue = {
  t: (key: string) => string;
};

const defaultValue: I18nValue = { t: (key: string) => key };

export const I18nContext = createContext<I18nValue>(defaultValue);

export function I18nProvider({
  children,
  dictionary,
}: {
  children: React.ReactNode;
  dictionary: Dictionary;
}) {
  const value = useMemo<I18nValue>(
    () => ({
      t: (key: string) => dictionary[key] ?? key,
    }),
    [dictionary],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export const useT = () => useContext(I18nContext).t;
