import type { Metadata } from 'next'
import { GeistSans } from 'geist/font/sans'
import { GeistMono } from 'geist/font/mono'
import { Analytics } from '@vercel/analytics/next'
import Script from 'next/script';
import "@/styles/globals.css";

export const metadata: Metadata = {
  title: 'Dereinne - Influencer Marketing Specialist',
  description: 'We are an Influencer Marketing Company, Built for brand owners who see influence as more than hype. Dereinne helps you nurture long-term value for your products using creators and influencers.',
  verification: {
    google: '9xH-1GIfTM7Y9nJFLbRbL-O4dTA81SsBME0AgWoC0yM',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.svg" />
      </head>
      <meta name="google-site-verification" content="9xH-1GIfTM7Y9nJFLbRbL-O4dTA81SsBME0AgWoC0yM" />

      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable}`}>
        <Script async src="https://tally.so/widgets/embed.js" />
        {children}
        <Analytics />
      </body>
    </html>
  )
}
