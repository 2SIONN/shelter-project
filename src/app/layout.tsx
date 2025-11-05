import './globals.css'
import Providers from '@/app/providers'
import { ServerI18nProvider } from '@/i18n/server'
import { cookies } from 'next/headers'
import { use } from 'react'

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const cookieStore = use(cookies())
  const loc = cookieStore.get('LOCALE')?.value ?? 'ko'

  return (
    <html lang={loc}>
      <body>
        <Providers>
          <ServerI18nProvider>{children}</ServerI18nProvider>
        </Providers>
      </body>
    </html>
  )
}
