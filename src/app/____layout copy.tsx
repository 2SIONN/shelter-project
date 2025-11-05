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
        <div className="container">
          <header className="py-4 flex items-center justify-between">
            <a href="/" className="text-xl font-bold">
              Adoption Center
            </a>
            <nav className="flex gap-4 text-sm">
              <a href="/pets" className="underline">
                동물목록
              </a>
              <a href="/apply/step-1" className="underline">
                신청하기
              </a>
              <a href="/application/lookup" className="underline">
                신청 조회
              </a>
              <a href="/admin" className="underline">
                관리자
              </a>
              <a href="/login" className="underline">
                Login
              </a>
              <a href="/locale/set?to=ko" className="underline">
                KO
              </a>
              <a href="/locale/set?to=en" className="underline">
                EN
              </a>
            </nav>
          </header>
          <hr className="my-2" />
          <Providers>
            <ServerI18nProvider>{children}</ServerI18nProvider>
          </Providers>
          <footer className="py-8 text-sm opacity-70">© 2025 Adoption Center</footer>
        </div>
      </body>
    </html>
  )
}
