import type { Metadata } from 'next'
import { Space_Mono, Unbounded } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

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
  title: 'Techno-Gala | AI scaling for mid-sized and regulated teams',
  description: 'Marguex Gala helps mid-sized teams turn scattered AI use into coordinated, measurable scale, even in lab and health settings. Book a free 30-minute call.',
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body className={`${spaceMono.variable} ${unbounded.variable} font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
