import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://legalshield-ai.com'), // replace with your domain
  title: 'LegalShield AI – #1 Global Legal Intelligence Platform',
  description:
    'AI-powered contract drafting, legal auditing, risk management, and compliance automation. Trusted by law firms worldwide.',
  keywords:
    'legal AI, contract drafting, legal audit, compliance, UNIDROIT, CISG, GDPR, UNCITRAL, risk management, legal technology',
  openGraph: {
    title: 'LegalShield AI – #1 Global Legal Intelligence Platform',
    description:
      "The world's leading AI platform for legal drafting, auditing, and compliance. Used by top law firms.",
    url: 'https://legalshield-ai.com',
    siteName: 'LegalShield AI',
    images: [{ url: '/og-image.jpg', width: 1200, height: 630 }],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'LegalShield AI – #1 Global Legal Intelligence',
    description: 'AI-powered legal drafting, auditing, and compliance.',
    images: ['/twitter-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: 'https://legalshield-ai.com',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'WebApplication',
              name: 'LegalShield AI',
              description:
                'AI-powered contract drafting, legal auditing, and compliance automation for legal professionals.',
              applicationCategory: 'Legal',
              operatingSystem: 'All',
              browserRequirements: 'Modern browser',
              offers: {
                '@type': 'Offer',
                price: '99',
                priceCurrency: 'USD',
                availability: 'https://schema.org/InStock',
              },
            }),
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
