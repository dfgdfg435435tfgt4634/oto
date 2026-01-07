import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "@/app/globals.css"; // Fixed import path to be absolute
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import CookieBanner from "@/components/CookieBanner";
import Breadcrumb from "@/components/Breadcrumb";
import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import { notFound } from 'next/navigation';

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Oto Boya ve Kaporta Servisi | ARK Auto Garage",
  description: "Profesyonel oto boya, kaporta onarımı, lokal boya ve pasta cila hizmetleri. Sigorta hasar onarımı yapılır.",
  keywords: ["oto boya servisi", "kaporta onarımı", "lokal boya", "pasta cila", "oto kaporta ustası", "sigorta hasar onarımı"],
  openGraph: {
    title: "ARK Auto Garage | Premium Oto Servis",
    description: "Aracınız için en iyi bakım. Boya, kaporta ve seramik kaplama.",
    type: "website",
    locale: "tr_TR",
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-touch-icon.png',
  },
  alternates: {
    languages: {
      'tr': '/tr',
      'ar': '/ar',
    },
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "AutoBodyShop",
      "name": "ARK Auto Garage",
      "image": [
        "https://images.unsplash.com/photo-1616400619175-5beda3a17896"
      ],
      "description": "Profesyonel oto boya, kaporta onarımı ve seramik kaplama merkezi.",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Maslak Atatürk Oto Sanayi 2. Kısım",
        "addressLocality": "Sarıyer",
        "addressRegion": "İstanbul",
        "postalCode": "34398",
        "addressCountry": "TR"
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": 41.111162,
        "longitude": 29.023246
      },
      "url": "https://www.arkautogarage.com",
      "telephone": "+905555555555",
      "openingHoursSpecification": [
        {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday"
          ],
          "opens": "08:30",
          "closes": "19:00"
        }
      ],
      "priceRange": "$$"
    },
    {
      "@type": "WebSite",
      "name": "ARK Auto Garage",
      "url": "https://www.arkautogarage.com",
      "potentialAction": {
        "@type": "SearchAction",
        "target": {
          "@type": "EntryPoint",
          "urlTemplate": "https://www.arkautogarage.com/search?q={search_term_string}"
        },
        "query-input": "required name=search_term_string"
      }
    }
  ]
};

export default async function LocaleLayout({
  children,
  params
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  // Ensure that the incoming `locale` is valid
  if (!['tr', 'ar'].includes(locale)) {
    notFound();
  }

  // Providing all messages to the client
  // side is the easiest way to get started
  const messages = await getMessages();

  // Set direction for Arabic
  const dir = locale === 'ar' ? 'rtl' : 'ltr';
  const lang = locale;

  return (
    <html lang={lang} dir={dir}>
      <body className={inter.className}>
        <NextIntlClientProvider messages={messages}>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
          />
          <Header />
          <Breadcrumb />
          <main style={{ minHeight: '100vh' }}>
            {children}
          </main>
          <Footer />
          <WhatsAppButton />
          <CookieBanner />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
