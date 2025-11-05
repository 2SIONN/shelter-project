import { cookies } from 'next/headers';
import { use } from 'react';
import { I18nProvider } from './context';
import { dictionaries, type Locale } from './dictionaries';

export function ServerI18nProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const cookieStore = use(cookies());
  const loc = (cookieStore.get('LOCALE')?.value as Locale) || 'ko';
  const dict = dictionaries[loc] ?? dictionaries.ko;

  return <I18nProvider dictionary={dict}>{children}</I18nProvider>;
}
