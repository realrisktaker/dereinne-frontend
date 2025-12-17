import type { Metadata } from 'next'
import { IBM_Plex_Sans_Devanagari } from 'next/font/google';
import { Analytics } from '@vercel/analytics/next'
import Script from 'next/script';
import "@/styles/globals.css";

const ibmPlexSansDevanagari = IBM_Plex_Sans_Devanagari({
  subsets: ['devanagari'],
  weight: ['400', '700'],
});

export const metadata: Metadata = {
  title: 'Dereinne - Influencer Marketing Agency in Lagos',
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
    <html lang="en" className={ibmPlexSansDevanagari.className}>
      <head>
        <link rel="icon" href="/favicon.svg" />
        <link rel="apple-touch-icon" href="/favicon.svg" />
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-XPSG1RWDSN"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-XPSG1RWDSN');
          `}
        </Script>
        <script type="text/javascript"
          dangerouslySetInnerHTML={{ __html: `function zforms_open_window(url, height, width){var leftPos = 0;var topPos = 0;if(screen){leftPos = (screen.width - width) / 2;topPos = (screen.height - height) / 2;window.open(url, null, 'width='+width+',height='+height+',left='+leftPos+',top='+topPos+', toolbar=0, location=0, status=1, scrollbars=1, resizable=1');}}` }}
        />
      </head>
      <body>
        <Script async src="https://tally.so/widgets/embed.js" />
        {children}
        <Analytics />
      </body>
    </html>
  )
}
