import type { Metadata } from 'next'
import { GeistSans } from 'geist/font/sans'
import { GeistMono } from 'geist/font/mono'
import { Analytics } from '@vercel/analytics/next'
import Script from 'next/script';
import "@/styles/globals.css";

export const metadata: Metadata = {
  title: 'Dereinne - Influencer Marketing Specialist',
  description: 'Influencer Marketing Company',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable}`}>
        <Script async src="https://tally.so/widgets/embed.js" />
        {children}
        <Analytics />
      </body>
    </html>
  )
}
