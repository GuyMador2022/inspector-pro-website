import Header from "@/components/Header";
import Hero from "@/components/Hero";
import FeatureGrid from "@/components/FeatureGrid";
import FAQ from "@/components/FAQ";
import CTA from "@/components/CTA";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Inspector Pro - סריקות לייזר LiDAR ותיאום דיגיטלי לפרויקטי תשתית",
  description: "פלטפורמה מתקדמת לסריקות מציאות, המרת תוכניות DWG ל-מודל BIM ו-Digital Twin לצוותי תחזוקה. חיסכון של עד 70% בזמן תכנון.",
  keywords: [
    "Reality Capture",
    "סריקות לייזר LiDAR",
    "המרת DWG ל-BIM", 
    "Digital Twin לתחזוקה",
    "תיאום דיגיטלי בדפדפן",
    "As-Built Verify",
    "סריקות תלת ממד",
    "מודל BIM"
  ],
  openGraph: {
    title: "Inspector Pro - סריקות לייזר LiDAR ותיאום דיגיטלי",
    description: "פלטפורמה מתקדמת לסריקות מציאות והמרת 2D ל-3D לפרויקטי בנייה ותשתית",
    type: "website",
    locale: "he_IL",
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
};

export default function HomePage() {
  // Structured Data for SEO
  const structuredData = {
    "@context": "https://schema.org",
    "@type": ["SoftwareApplication", "Service"],
    "name": "Inspector Pro",
    "applicationCategory": "BusinessApplication",
    "operatingSystem": "Web Browser",
    "description": "פלטפורמה מתקדמת לסריקות מציאות, המרת תוכניות DWG ל-מודל BIM ו-Digital Twin לצוותי תחזוקה",
    "url": "https://inspectorpro.com",
    "provider": {
      "@type": "Organization",
      "name": "Inspector Pro"
    },
    "offers": {
      "@type": "Offer",
      "description": "סריקות לייזר LiDAR ותיאום דיגיטלי לפרויקטי תשתית"
    },
    "audience": {
      "@type": "Audience",
      "audienceType": ["Construction Managers", "BIM Managers", "Engineers"]
    }
  };

  const breadcrumbData = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "בית",
        "item": "https://inspectorpro.com"
      }
    ]
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbData) }}
      />
      <Header />
      <Hero />
      <FeatureGrid />
      <FAQ />
      <CTA />
    </>
  );
}
