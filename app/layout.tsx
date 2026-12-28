import type { Metadata } from 'next'
import localFont from 'next/font/local'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

// Self-hosted so builds don't depend on fetching from Google Fonts.
const inter = localFont({
  src: "./fonts/inter-latin.woff2",
  variable: "--font-inter",
  weight: "400 700",
});
const spaceMono = localFont({
  src: [
    { path: "./fonts/space-mono-latin-400.woff2", weight: "400" },
    { path: "./fonts/space-mono-latin-700.woff2", weight: "700" },
  ],
  variable: "--font-space-mono",
});
const unbounded = localFont({
  src: "./fonts/unbounded-latin.woff2",
  variable: "--font-unbounded",
  weight: "600",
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
