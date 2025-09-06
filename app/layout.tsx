import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
import "./globals.css"

export const metadata: Metadata = {
  title: "Dereinne - UGC Creator Marketing Platform",
  description:
    "We source, brief and book UGC creators, nano to major influencers for fast, tactical content. Perfect for product launches, seasonal promos and time-sensitive campaigns.",
  keywords:
    "UGC creators, influencer marketing, content creation, brand campaigns, social media marketing, creator engagement, Nigeria, Africa",
  authors: [{ name: "Dereinne" }],
  creator: "Dereinne",
  publisher: "Dereinne",
  robots: "index, follow",
  openGraph: {
    title: "Dereinne - UGC Creator Marketing Platform",
    description:
      "We source, brief and book UGC creators, nano to major influencers for fast, tactical content. Perfect for product launches, seasonal promos and time-sensitive campaigns.",
    url: "https://dereinne.com",
    siteName: "Dereinne",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Dereinne - UGC Creator Marketing Platform",
    description: "We source, brief and book UGC creators, nano to major influencers for fast, tactical content.",
    creator: "@dereinne",
  },
  viewport: "width=device-width, initial-scale=1",
  themeColor: "#c4f82a",
  category: "Marketing",
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable}`}>
        <Suspense fallback={null}>{children}</Suspense>
        <Analytics />
      </body>
    </html>
  )
}
