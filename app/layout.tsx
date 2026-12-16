import { Analytics } from '@vercel/analytics/next'
import { Geist, Geist_Mono } from 'next/font/google'
import type { Metadata, Viewport } from 'next'
import './globals.css'

const geistSans = Geist({ subsets: ['latin'], variable: '--font-geist-sans' })
const geistMono = Geist_Mono({ subsets: ['latin'], variable: '--font-geist-mono' })

export const metadata: Metadata = {
  title: 'Jeramy Daradal — Full-Stack Software Developer',
  description: 'Portfolio and resume of Jeramy Caleb S. Daradal, a full-stack software developer focused on reliable web, backend, and mobile applications.',
  generator: 'v0.app',
  openGraph: {
    title: 'Jeramy Daradal — Full-Stack Software Developer',
    description: 'Thoughtful software. Built to work.',
    type: 'website',
  },
  icons: {
    icon: { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#e8f4ff',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="bg-background">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased font-sans`}>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
