import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { SITE_URL } from "@/lib/site";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700", "800"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const SITE_DESCRIPTION =
  "Digital marketing expert in Dhaka, Bangladesh. Tajul Shahin scales e-commerce brands with Meta & Google Ads, video creatives, COD landing pages and server-side CAPI tracking.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default:
      "Tajul Shahin | Digital Marketing Expert in Bangladesh & Web Developer",
    template: "%s | Tajul Shahin",
  },
  description: SITE_DESCRIPTION,
  keywords: [
    "Tajul Shahin",
    "digital marketing expert in Bangladesh",
    "digital marketing expert in Dhaka",
    "facebook ads expert in Bangladesh",
    "meta ads expert in Bangladesh",
    "Google Ads expert in Bangladesh",
    "performance marketing consultant",
    "Meta Conversions API expert",
    "server-side tracking",
    "COD landing page design Bangladesh",
    "ecommerce marketing Bangladesh",
    "sales funnel expert",
  ],
  authors: [{ name: "Tajul Shahin", url: SITE_URL }],
  creator: "Tajul Shahin",
  publisher: "Tajul Shahin",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "Tajul Shahin",
    title:
      "Tajul Shahin | Digital Marketing Expert in Bangladesh & Web Developer",
    description: SITE_DESCRIPTION,
    images: [
      {
        url: "/images/tazul_shahin.png",
        width: 800,
        height: 1000,
        alt: "Tajul Shahin - Digital Marketing Expert in Bangladesh",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Tajul Shahin | Digital Marketing Expert in Bangladesh & Web Developer",
    description: SITE_DESCRIPTION,
    images: ["/images/tazul_shahin.png"],
  },
  icons: {
    icon: [
      { url: "/icon.png", sizes: "32x32", type: "image/png" },
      { url: "/icon.svg", sizes: "any", type: "image/svg+xml" },
    ],
    apple: [
      { url: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: "Tajul Shahin",
      description: SITE_DESCRIPTION,
      publisher: { "@id": `${SITE_URL}/#person` },
      inLanguage: "en",
    },
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: "Tajul Shahin",
      url: `${SITE_URL}/`,
      image: `${SITE_URL}/images/tazul_shahin.png`,
      jobTitle: "Digital Marketing Expert & Web Developer",
      description: SITE_DESCRIPTION,
      email: "tajulshahin96@gmail.com",
      telephone: "+8801629105607",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Dhaka",
        addressCountry: "BD",
      },
      knowsAbout: [
        "Digital Marketing",
        "Facebook Ads",
        "Meta Ads",
        "Google Ads",
        "Meta Pixel",
        "Meta Conversions API (CAPI)",
        "Server-Side Tracking",
        "Google Tag Manager",
        "GA4",
        "Conversion Rate Optimization",
        "Sales Funnels",
        "COD Landing Pages",
        "Video Ad Creatives",
        "WhatsApp Order Recovery",
        "Web Development",
      ],
    },
    {
      "@type": "ProfessionalService",
      "@id": `${SITE_URL}/#service`,
      name: "Tajul Shahin - Digital Marketing & Web Development",
      url: `${SITE_URL}/`,
      image: `${SITE_URL}/images/tazul_shahin.png`,
      description: SITE_DESCRIPTION,
      email: "tajulshahin96@gmail.com",
      telephone: "+8801629105607",
      founder: { "@id": `${SITE_URL}/#person` },
      provider: { "@id": `${SITE_URL}/#person` },
      address: {
        "@type": "PostalAddress",
        addressLocality: "Dhaka",
        addressCountry: "BD",
      },
      areaServed: [
        { "@type": "Country", name: "Bangladesh" },
        "Worldwide",
      ],
      knowsAbout: [
        "Meta Ads",
        "Google Ads",
        "Meta Conversions API (CAPI)",
        "COD Landing Pages",
        "E-Commerce Growth",
      ],
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`light scroll-smooth ${plusJakartaSans.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col font-sans antialiased text-slate-900 bg-slate-50 selection:bg-blue-600 selection:text-white">
        {children}
      </body>
    </html>
  );
}
