import type { Metadata } from 'next'
import { Roboto, League_Spartan } from 'next/font/google'
import './globals.css'
import { Navigation } from '@/components/layout/Navigation'
import { Footer } from '@/components/layout/Footer'
import { PostHogProvider } from '@/components/providers/PostHogProvider'

const roboto = Roboto({
  weight: ['400', '500'],
  subsets: ['latin'],
  variable: '--font-roboto',
  display: 'swap',
})

const leagueSpartan = League_Spartan({
  subsets: ['latin'],
  variable: '--font-league-spartan',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'https://evanspremierrealty.com'),
  title: {
    default: 'Evans Premier Realty Group | San Antonio Real Estate | James Evans',
    template: '%s | Evans Premier Realty Group',
  },
  description:
    'James Evans, REALTOR® with lpt Realty. Expert San Antonio real estate — buying, selling, and investing across Alamo Ranch, Alamo Heights, Stone Oak, Boerne, Helotes, and The Dominion.',
  keywords: [
    'San Antonio real estate',
    'San Antonio homes for sale',
    'James Evans REALTOR',
    'Evans Premier Realty',
    'lpt Realty San Antonio',
    'Alamo Ranch homes',
    'Stone Oak real estate',
    'Boerne homes for sale',
    'San Antonio buyer agent',
    'San Antonio listing agent',
  ],
  authors: [{ name: 'James Evans', url: 'https://evanspremierrealty.com/about' }],
  creator: 'James Evans',
  publisher: 'Evans Premier Realty Group',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://evanspremierrealty.com',
    siteName: 'Evans Premier Realty Group',
    title: 'Evans Premier Realty Group | San Antonio Real Estate',
    description:
      'Expert San Antonio real estate — buying, selling, and investing. James Evans, REALTOR® with lpt Realty.',
    images: [
      {
        url: '/images/og-default.jpg',
        width: 1200,
        height: 630,
        alt: 'Evans Premier Realty Group — San Antonio Real Estate',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Evans Premier Realty Group | San Antonio Real Estate',
    description: 'Expert San Antonio real estate. James Evans, REALTOR® with lpt Realty.',
    images: ['/images/og-default.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'YOUR_GOOGLE_SEARCH_CONSOLE_TOKEN',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${roboto.variable} ${leagueSpartan.variable}`}>
      <body className="min-h-screen flex flex-col bg-background text-foreground">
        <PostHogProvider>
          <Navigation />
          <main className="flex-1">{children}</main>
          <Footer />
        </PostHogProvider>
      </body>
    </html>
  )
}
