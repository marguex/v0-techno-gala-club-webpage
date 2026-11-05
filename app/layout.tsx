import type { Metadata } from 'next'
import { Inter, Space_Mono, Unbounded } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600", "700"],
});
const spaceMono = Space_Mono({
  subsets: ["latin"],
  variable: "--font-space-mono",
  weight: ["400", "700"],
});
const unbounded = Unbounded({
  subsets: ["latin"],
  variable: "--font-unbounded",
  weight: ["600"],
});

export const metadata: Metadata = {
  title: 'Techno Gala | AI scaling for mid-sized and regulated teams',
  description: 'Techno Gala helps mid-sized teams turn scattered AI use into coordinated, measurable scale, even in lab and health settings. Book a free 30-minute call.',
  openGraph: {
    title: 'Techno Gala | AI scaling for mid-sized and regulated teams',
    description: 'Techno Gala helps mid-sized teams turn scattered AI use into coordinated, measurable scale, even in lab and health settings. Book a free 30-minute call.',
    images: [{ url: '/og-image.png', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Techno Gala | AI scaling for mid-sized and regulated teams',
    description: 'Techno Gala helps mid-sized teams turn scattered AI use into coordinated, measurable scale, even in lab and health settings. Book a free 30-minute call.',
    images: ['/og-image.png'],
  },
  icons: {
    icon: [
      { url: '/icon.svg' },
      { url: '/favicon.ico', sizes: 'any' },
    ],
    apple: '/apple-touch-icon.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body className={`${inter.variable} ${spaceMono.variable} ${unbounded.variable} font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
