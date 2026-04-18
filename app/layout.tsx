import type { Metadata } from 'next'
import { Inter, Crimson_Pro } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const crimson = Crimson_Pro({ subsets: ['latin'], variable: '--font-crimson', weight: ['400', '500', '600'] })

export const metadata: Metadata = {
  title: 'Sanctuary - Funeral Home Management',
  description: 'FTC-compliant pricing transparency and sales capture for funeral homes',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${crimson.variable} font-sans antialiased bg-slate-50`}>
        {children}
      </body>
    </html>
  )
}
