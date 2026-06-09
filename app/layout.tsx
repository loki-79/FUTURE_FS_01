import type { Metadata } from 'next'
import { DM_Serif_Display, JetBrains_Mono, DM_Sans } from 'next/font/google'
import './globals.css'

const dmSerif = DM_Serif_Display({
  weight: ['400'],
  subsets: ['latin'],
  variable: '--font-display',
})

const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-body',
})

export const metadata: Metadata = {
  title: 'Thota Lokesh — ML Engineer Portfolio',
  description: 'Thota Lokesh | Data Scientist & ML Engineer — turning data into decisions.',
  openGraph: {
    title: 'ML Engineer Portfolio',
    description: 'Data Scientist & ML Engineer — turning data into decisions.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${dmSerif.variable} ${jetbrains.variable} ${dmSans.variable}`}>
      <body className="bg-ink text-paper antialiased">
        {children}
      </body>
    </html>
  )
}
