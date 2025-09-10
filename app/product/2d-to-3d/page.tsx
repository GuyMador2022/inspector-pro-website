import Header from "@/components/Header";
import Breadcrumbs from "@/components/Breadcrumbs";
import FAQ from "@/components/FAQ";
import CTA from "@/components/CTA";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "המרת תוכניות DWG ל-מודל BIM תלת-ממדי | Inspector Pro",
  description: "המרה אוטומטית של תוכניות DWG ו-DXF למודל BIM תלת-ממדי מלא. חיסכון של 70% בזמן מודלינג עם דיוק מירבי ובקרת איכות מתקדמת.",
  keywords: [
    "המרת DWG ל-BIM",
    "המרת תוכניות 2D ל-3D", 
    "מודל BIM אוטומטי",
    "המרת DXF לרוויט",
    "תוכניות CAD ל-BIM",
    "מודלינג BIM אוטומטי"
  ],
  openGraph: {
    title: "המרת תוכניות DWG ל-מודל BIM | Inspector Pro",
    description: "המרה אוטומטית של תוכניות למודל BIM תלת-ממדי. חיסכון 70% בזמן מודלינג",
    type: "website",
  },
};

const breadcrumbItems = [
  { label: "בית", href: "/" },
  { label: "מוצרים", href: "/product" },
  { label: "המרת DWG ל-BIM" }
];

const faqItems = [
  {
    q: "איזה פורמטים נתמכים בהמרת תוכניות DWG ל-מודל BIM?",
    a: "אנחנו תומכים במגוון רחב של פורמטים: DWG, DXF, PDF שטוח, ואפילו תמונות סרוקות של תוכניות. הפלט כולל IFC, RVT (Revit), SKP (SketchUp), OBJ ועוד פורמטי BIM מקובלים."
  },
  {
    q: "כמה זמן לוקחת המרת תוכניות 2D ל-מודל BIM תלת-ממדי?",
    a: "תלוי במורכבות הפרויקט - פרויקט בסיסי יכול להיות מוכן תוך כמה שעות, פרויקטים מורכבים עד 3-5 ימי עסקים. המהירות שלנו מהירה פי 10 ממודלינג ידני מסורתי."
  },
  {
    q: "מה כוללת בקרת האיכות במודל BIM שנוצר?",
    a: "בקרת האיכות שלנו כוללת: בדיקת עקביות גיאומטרית, זיהוי קולזיות, וידוא שלמות נתונים, בדיקת תקינות IFC והתאמה לסטנדרטים בינלאומיים."
  },
  {
    q: "האם ניתן לערוך את מודל ה-BIM לאחר ההמרה?",
    a: "בהחלט! המודל שנוצר הוא מודל BIM מלא וניתן לעריכה בכל תוכנות ה-BIM הפופולריות כמו Revit, ArchiCAD, Tekla ועוד. הנתונים משומרים במבנה היררכי וסמנטי מלא."
  },
  {
    q: "איך מבטיחים דיוק בהמרת תוכניות DWG למודל תלת-ממדי?",
    a: "אנחנו משתמשים באלגוריתמי AI מתקדמים שזוכים לאימון מתמיד על אלפי תוכניות. בנוסף, כל מודל עובר בקרת איכות אוטומטית ואנושית לוודא דיוק מירבי."
  }
];

export default function TwoDto3D() {
  // Structured Data for this service
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "המרת תוכניות DWG ל-מודל BIM",
    "description": "המרה אוטומטית של תוכניות DWG ו-DXF למודל BIM תלת-ממדי מלא",
    "provider": {
      "@type": "Organization", 
      "name": "Inspector Pro"
    },
    "areaServed": "ישראל",
    "availableChannel": {
      "@type": "ServiceChannel",
      "serviceUrl": "https://inspectorpro.com/product/2d-to-3d"
    },
    "offers": {
      "@type": "Offer",
      "description": "חיסכון של 70% בזמן מודלינג BIM"
    }
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <Header />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 via-white to-purple-50 py-16">
        <div className="max-w-6xl mx-auto px-6">
          <Breadcrumbs items={breadcrumbItems} className="mb-8" />
          
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 mb-6 leading-tight">
              המרת תוכניות DWG ל-מודל BIM
              <span className="block text-blue-600 mt-2">תלת-ממדי מלא</span>
            </h1>
            <p className="text-xl md:text-2xl text-slate-600 max-w-4xl mx-auto leading-relaxed mb-8">
              המרה אוטומטית של תוכניות DWG ו-DXF למודל BIM תלת-ממדי מלא. 
              <strong className="text-blue-600"> חיסכון של 70% בזמן מודלינג</strong> עם דיוק מירבי ובקרת איכות מתקדמת.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <a 
                href="/demo" 
                className="inline-flex items-center justify-center px-8 py-4 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 hover:scale-105 transition-all duration-200 shadow-lg"
              >
                <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h1m4 0h1m-6 4h1m4 0h1m2-7v12a2 2 0 01-2 2H6a2 2 0 01-2-2V7a2 2 0 012-2h8l4 4z" />
                </svg>
                קבלו דמו של התוכניות שלכם
              </a>
              <a 
                href="#how-it-works" 
                className="inline-flex items-center justify-center px-8 py-4 border-2 border-blue-600 text-blue-600 font-semibold rounded-lg hover:bg-blue-50 hover:scale-105 transition-all duration-200"
              >
                איך זה עובד?
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </a>
            </div>

            {/* Visual Before/After */}
            <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              <div className="bg-slate-100 rounded-xl p-8 border-2 border-slate-200">
                <h3 className="text-lg font-semibold mb-4 text-slate-700">לפני - תוכניות DWG 2D</h3>
                <div className="aspect-video bg-white rounded-lg flex items-center justify-center border-2 border-dashed border-slate-300">
                  <svg className="w-20 h-20 text-slate-400" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M3 3h18v18H3V3zm2 2v14h14V5H5zm2 2h10v2H7V7zm0 4h10v2H7v-2zm0 4h7v2H7v-2z"/>
                  </svg>
                </div>
                <p className="text-sm text-slate-600 mt-3">תוכניות שטוחות, מידע מוגבל, קשה לוויזואליזציה</p>
              </div>
              
              <div className="bg-blue-50 rounded-xl p-8 border-2 border-blue-200">
                <h3 className="text-lg font-semibold mb-4 text-blue-700">אחרי - מודל BIM תלת-ממדי</h3>
                <div className="aspect-video bg-gradient-to-br from-blue-100 to-purple-100 rounded-lg flex items-center justify-center">
                  <svg className="w-20 h-20 text-blue-600" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2L2 7v10c0 5.55 3.84 9.74 9 11 5.16-1.26 9-5.45 9-11V7l-10-5z"/>
                  </svg>
                </div>
                <p className="text-sm text-blue-600 mt-3">מודל תלת-ממדי מלא, נתונים סמנטיים, קל לעריכה ושיתוף</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
              יתרונות המרת תוכניות DWG למודל BIM
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              למה אלפי מהנדסים בוחרים בפתרון שלנו להמרת תוכניות למודלי BIM
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <div className="group text-center">
              <div className="w-20 h-20 bg-blue-100 rounded-full mx-auto mb-6 flex items-center justify-center group-hover:scale-110 transition-transform duration-200">
                <svg className="w-10 h-10 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-4">מהירות פי 10</h3>
              <p className="text-slate-600 leading-relaxed">
                חיסכון של 70% בזמן מודלינג BIM לעומת עבודה ידנית מסורתית. מה שקודם לקח שבועות, היום תוך ימים.
              </p>
            </div>
            
            <div className="group text-center">
              <div className="w-20 h-20 bg-emerald-100 rounded-full mx-auto mb-6 flex items-center justify-center group-hover:scale-110 transition-transform duration-200">
                <svg className="w-10 h-10 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-4">דיוק מירבי</h3>
              <p className="text-slate-600 leading-relaxed">
                אלגוריתמי AI מתקדמים עם בקרת איכות אוטומטית ואנושית. דיוק של 99.9% בהמרת הגיאומטריה והנתונים.
              </p>
            </div>
            
            <div className="group text-center">
              <div className="w-20 h-20 bg-purple-100 rounded-full mx-auto mb-6 flex items-center justify-center group-hover:scale-110 transition-transform duration-200">
                <svg className="w-10 h-10 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-4">תואמות מלאה</h3>
              <p className="text-slate-600 leading-relaxed">
                פלט ב-IFC, Revit, ArchiCAD, Tekla ועוד. המודלים עובדים בכל תוכנות ה-BIM הפופולריות ללא בעיות.
              </p>
            </div>
          </div>

          {/* Statistics */}
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-8 md:p-12">
            <div className="grid md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-4xl md:text-5xl font-bold text-blue-600 mb-2">70%</div>
                <div className="text-slate-600 font-semibold">חיסכון בזמן</div>
              </div>
              <div>
                <div className="text-4xl md:text-5xl font-bold text-emerald-600 mb-2">99.9%</div>
                <div className="text-slate-600 font-semibold">דיוק המרה</div>
              </div>
              <div>
                <div className="text-4xl md:text-5xl font-bold text-purple-600 mb-2">15+</div>
                <div className="text-slate-600 font-semibold">פורמטים נתמכים</div>
              </div>
              <div>
                <div className="text-4xl md:text-5xl font-bold text-orange-600 mb-2">2000+</div>
                <div className="text-slate-600 font-semibold">פרויקטים הומרו</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-20 bg-slate-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
              איך עובדת המרת DWG ל-מודל BIM?
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              תהליך פשוט ומהיר שהופך תוכניות DWG למודל BIM תלת-ממדי מלא
            </p>
          </div>
          
          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full mx-auto mb-6 flex items-center justify-center text-blue-600 font-bold text-xl">1</div>
              <h3 className="text-lg font-semibold text-slate-900 mb-3">העלאת קבצים</h3>
              <p className="text-slate-600">העלו קבצי DWG, DXF או PDF של התוכניות שלכם לפלטפורמה</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-emerald-100 rounded-full mx-auto mb-6 flex items-center justify-center text-emerald-600 font-bold text-xl">2</div>
              <h3 className="text-lg font-semibold text-slate-900 mb-3">עיבוד AI</h3>
              <p className="text-slate-600">האלגוריתמים שלנו מזהים ומסווגים אלמנטים באופן אוטומטי</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full mx-auto mb-6 flex items-center justify-center text-purple-600 font-bold text-xl">3</div>
              <h3 className="text-lg font-semibold text-slate-900 mb-3">יצירת מודל 3D</h3>
              <p className="text-slate-600">המערכת יוצרת מודל BIM תלת-ממדי מלא עם כל הנתונים הסמנטיים</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-orange-100 rounded-full mx-auto mb-6 flex items-center justify-center text-orange-600 font-bold text-xl">4</div>
              <h3 className="text-lg font-semibold text-slate-900 mb-3">בקרת איכות</h3>
              <p className="text-slate-600">בדיקות אוטומטיות ואנושיות מבטיחות דיוק ושלמות המודל</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <FAQ items={faqItems} title="שאלות נפוצות על המרת DWG ל-BIM" />
      
      <CTA />
    </>
  );
}
