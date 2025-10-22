import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Trading Halal Apps - Platform Investasi Syariah',
  description: 'Platform trading indicator realtime untuk perusahaan halal sesuai manhaj Ahlus Sunnah wal Jamaah',
  keywords: 'trading halal, investasi syariah, saham halal, indicator realtime',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="id" className="islamic-pattern">
      <body className={inter.className}>
        <div className="min-h-screen bg-islamic-cream/50">
          {children}
        </div>
      </body>
    </html>
  )
}