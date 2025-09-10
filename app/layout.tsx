import "./globals.css";
import type { Metadata } from "next";
import { Heebo } from "next/font/google";

const heebo = Heebo({
  subsets: ['hebrew', 'latin'],
  display: 'swap',
  variable: '--font-heebo',
});

export const metadata: Metadata = {
  title: "Inspector Pro - סריקות לייזר LiDAR ותיאום דיגיטלי לפרויקטי תשתית",
  description: "פלטפורמה מתקדמת לסריקות מציאות, המרת תוכניות DWG ל-מודל BIM ו-Digital Twin לצוותי תחזוקה. חיסכון של עד 70% בזמן תכנון.",
  keywords: ["Reality Capture", "סריקות לייזר LiDAR", "המרת DWG ל-BIM", "Digital Twin", "תיאום דיגיטלי", "BIM"],
  authors: [{ name: "Inspector Pro" }],
  creator: "Inspector Pro",
  publisher: "Inspector Pro",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://inspectorpro.com'),
  alternates: {
    canonical: '/',
    languages: {
      'he-IL': '/he',
      'en-US': '/en',
    },
  },
  robots: {
    index: true,
    follow: true,
    nocache: true,
    googleBot: {
      index: true,
      follow: false,
      noimageindex: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'he_IL',
    url: 'https://inspectorpro.com',
    title: "Inspector Pro - סריקות לייזר LiDAR ותיאום דיגיטלי",
    description: "פלטפורמה מתקדמת לסריקות מציאות והמרת 2D ל-3D לפרויקטי בנייה ותשתית",
    siteName: 'Inspector Pro',
  },
  twitter: {
    card: 'summary_large_image',
    title: "Inspector Pro - סריקות לייזר LiDAR ותיאום דיגיטלי",
    description: "פלטפורמה מתקדמת לסריקות מציאות והמרת 2D ל-3D לפרויקטי בנייה ותשתית",
  },
  verification: {
    google: 'google-site-verification-code',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="he" dir="rtl" className={heebo.variable}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://fonts.googleapis.com" />
        <meta name="theme-color" content="#059669" />
        <meta name="color-scheme" content="light" />
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
      </head>
      <body className={`${heebo.className} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
