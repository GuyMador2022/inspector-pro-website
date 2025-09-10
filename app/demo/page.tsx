import Header from "@/components/Header";
import CTA from "@/components/CTA";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "בקשת דמו חינם - Inspector Pro | סריקות לייזר LiDAR ותיאום דיגיטלי",
  description: "בקשו הדגמה אישית של פלטפורמת Inspector Pro. גלו איך סריקות לייזר LiDAR והמרת DWG ל-BIM יכולים לחסוך 70% מזמן התכנון שלכם.",
  keywords: [
    "דמו Inspector Pro",
    "הדגמה אישית סריקות לייזר",
    "בקשת דמו BIM",
    "תיאום דיגיטלי דמו",
    "הדגמת המרת 2D ל-3D"
  ],
  openGraph: {
    title: "בקשת דמו חינם - Inspector Pro",
    description: "הדגמה אישית של פלטפורמת Inspector Pro לסריקות מציאות ותיאום דיגיטלי",
    type: "website",
  },
};

export default function Demo() {
  // Structured Data for Demo Page
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "הדגמת Inspector Pro",
    "description": "הדגמה אישית של פלטפורמה לסריקות לייזר LiDAR והמרת DWG ל-BIM",
    "provider": {
      "@type": "Organization",
      "name": "Inspector Pro"
    },
    "offers": {
      "@type": "Offer",
      "price": "0",
      "priceCurrency": "ILS",
      "description": "הדגמה חינם בת 30 דקות"
    }
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <Header />
      <div className="min-h-screen bg-white">
        {/* Hero Section */}
        <section className="py-20 lg:py-24 bg-gradient-to-br from-emerald-50 to-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl lg:text-6xl font-bold text-slate-900 mb-6">
              בקשת דמו חינם
            </h1>
            <p className="text-xl md:text-2xl text-slate-600 max-w-4xl mx-auto leading-relaxed mb-8">
              גלו איך <strong className="text-emerald-600">סריקות לייזר LiDAR והמרת DWG ל-BIM</strong> יכולים 
              לחסוך עד 70% מזמן התכנון שלכם. 
              <br />הדגמה אישית בת 30 דקות עם המומחים שלנו.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="#demo-form" 
                className="inline-flex items-center justify-center bg-emerald-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-emerald-700 hover:scale-105 transition-all duration-200 shadow-lg"
              >
                <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h1m4 0h1m-6 4h1m4 0h1m2-7v12a2 2 0 01-2 2H6a2 2 0 01-2-2V7a2 2 0 012-2h8l4 4z" />
                </svg>
                בקשו דמו עכשיו
              </a>
              <a 
                href="/contact" 
                className="inline-flex items-center justify-center border-2 border-emerald-600 text-emerald-600 px-8 py-4 rounded-lg font-semibold hover:bg-emerald-50 hover:scale-105 transition-all duration-200"
              >
                <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
                דברו איתנו
              </a>
            </div>
          </div>
        </section>

        {/* Benefits */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">מה תקבלו בהדגמה?</h2>
              <p className="text-xl text-slate-600 max-w-3xl mx-auto">
                הדגמה מותאמת אישית לצרכים הספציפיים שלכם עם התמחות בפרויקטי תשתית
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center group">
                <div className="w-20 h-20 bg-emerald-100 rounded-full mx-auto mb-6 flex items-center justify-center group-hover:scale-110 transition-transform duration-200">
                  <svg className="w-10 h-10 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-slate-900 mb-4">הדגמה מותאמת לפרויקטי תשתית</h3>
                <p className="text-slate-600 leading-relaxed">
                  נתאים את ההדגמה לסוג הפרויקטים והאתגרים הספציפיים שלכם בתחום התשתיות והבנייה.
                </p>
              </div>
              <div className="text-center group">
                <div className="w-20 h-20 bg-blue-100 rounded-full mx-auto mb-6 flex items-center justify-center group-hover:scale-110 transition-transform duration-200">
                  <svg className="w-10 h-10 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-slate-900 mb-4">ניתוח ROI וחיסכון</h3>
                <p className="text-slate-600 leading-relaxed">
                  נציג איך הפלטפורמה חוסכת עד 70% מזמן התכנון ופותרת את הבעיות שאתם מתמודדים איתן היום.
                </p>
              </div>
              <div className="text-center group">
                <div className="w-20 h-20 bg-purple-100 rounded-full mx-auto mb-6 flex items-center justify-center group-hover:scale-110 transition-transform duration-200">
                  <svg className="w-10 h-10 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-slate-900 mb-4">תכנון יישום במארגון</h3>
                <p className="text-slate-600 leading-relaxed">
                  נעזור לכם להבין את התועלת העסקית ולתכנן יישום מדורג של הפלטפורמה במארגון שלכם.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Demo Topics */}
        <section className="py-20 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">נושאי ההדגמה</h2>
              <p className="text-xl text-slate-600">מה נכסה יחד במהלך ההדגמה - מותאם לפרויקטי תשתית</p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-white p-6 rounded-xl border border-gray-100 hover:shadow-lg transition-shadow group">
                <div className="w-14 h-14 bg-emerald-100 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-200">
                  <svg className="w-7 h-7 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
                  </svg>
                </div>
                <h3 className="font-semibold text-slate-900 mb-2">סריקות לייזר LiDAR</h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  LiDAR, צילומי 360° ועיבוד ענני נקודות לפרויקטי תשתית
                </p>
              </div>
              <div className="bg-white p-6 rounded-xl border border-gray-100 hover:shadow-lg transition-shadow group">
                <div className="w-14 h-14 bg-blue-100 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-200">
                  <svg className="w-7 h-7 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4" />
                  </svg>
                </div>
                <h3 className="font-semibold text-slate-900 mb-2">המרת תוכניות DWG ל-מודל BIM</h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  המרה אוטומטית של תוכניות למודלים תלת-ממדיים מלאים
                </p>
              </div>
              <div className="bg-white p-6 rounded-xl border border-gray-100 hover:shadow-lg transition-shadow group">
                <div className="w-14 h-14 bg-purple-100 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-200">
                  <svg className="w-7 h-7 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </div>
                <h3 className="font-semibold text-slate-900 mb-2">תיאום דיגיטלי בדפדפן</h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Viewer בדפדפן, מדידות ועבודה משתפת ללא התקנת תוכנה
                </p>
              </div>
              <div className="bg-white p-6 rounded-xl border border-gray-100 hover:shadow-lg transition-shadow group">
                <div className="w-14 h-14 bg-orange-100 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-200">
                  <svg className="w-7 h-7 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                </div>
                <h3 className="font-semibold text-slate-900 mb-2">Digital Twin לצוותי תחזוקה</h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  השוואות בין גרסאות וזיהוי שינויים עם מעקב זמן אמת
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Demo Form */}
        <section id="demo-form" className="py-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">בקשו דמו אישי</h2>
              <p className="text-xl text-slate-600">
                מלאו את הפרטים ונחזור אליכם תוך 24 שעות לתיאום הדגמה מותאמת
              </p>
            </div>
            
            <div className="bg-slate-50 p-8 lg:p-12 rounded-2xl shadow-xl">
              <form className="space-y-6" aria-label="טופס בקשת דמו">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="firstName" className="block text-sm font-semibold text-slate-900 mb-2">
                      שם פרטי *
                    </label>
                    <input
                      type="text"
                      id="firstName"
                      name="firstName"
                      required
                      aria-describedby="firstName-error"
                      className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors"
                      placeholder="הכניסו שם פרטי"
                    />
                  </div>
                  <div>
                    <label htmlFor="lastName" className="block text-sm font-semibold text-slate-900 mb-2">
                      שם משפחה *
                    </label>
                    <input
                      type="text"
                      id="lastName"
                      name="lastName"
                      required
                      aria-describedby="lastName-error"
                      className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors"
                      placeholder="הכניסו שם משפחה"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="email" className="block text-sm font-semibold text-slate-900 mb-2">
                      דוא"ל עסקי *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      aria-describedby="email-error"
                      className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors"
                      placeholder="example@company.com"
                    />
                  </div>
                  <div>
                    <label htmlFor="company" className="block text-sm font-semibold text-slate-900 mb-2">
                      חברה *
                    </label>
                    <input
                      type="text"
                      id="company"
                      name="company"
                      required
                      className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors"
                      placeholder="שם החברה"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="role" className="block text-sm font-semibold text-slate-900 mb-2">
                      תפקיד
                    </label>
                    <input
                      type="text"
                      id="role"
                      name="role"
                      className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors"
                      placeholder="מנהל פרויקטים, אדריכל, מהנדס..."
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-sm font-semibold text-slate-900 mb-2">
                      טלפון
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors"
                      placeholder="050-1234567"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="interest" className="block text-sm font-semibold text-slate-900 mb-2">
                    מה מעניין אותכם ביותר?
                  </label>
                  <select
                    id="interest"
                    name="interest"
                    className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors"
                  >
                    <option value="">בחרו נושא מעניין</option>
                    <option value="lidar-scan">סריקות לייזר LiDAR לפרויקטי תשתית</option>
                    <option value="dwg-to-bim">המרת תוכניות DWG ל-מודל BIM</option>
                    <option value="digital-twin">Digital Twin לצוותי תחזוקה</option>
                    <option value="digital-coordination">תיאום דיגיטלי בדפדפן</option>
                    <option value="all">כל הפתרונות</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="projectType" className="block text-sm font-semibold text-slate-900 mb-2">
                    סוג הפרויקטים שלכם
                  </label>
                  <select
                    id="projectType"
                    name="projectType"
                    className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors"
                  >
                    <option value="">בחרו סוג פרויקט</option>
                    <option value="infrastructure">תשתיות ותחבורה</option>
                    <option value="residential">בנייה למגורים</option>
                    <option value="commercial">בנייה מסחרית</option>
                    <option value="industrial">מתקנים תעשייתיים</option>
                    <option value="renovation">שיפוץ ושדרוג</option>
                    <option value="other">אחר</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="challenges" className="block text-sm font-semibold text-slate-900 mb-2">
                    אתגרים נוכחיים (אופציונלי)
                  </label>
                  <textarea
                    id="challenges"
                    name="challenges"
                    rows={4}
                    className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors"
                    placeholder="ספרו לנו על האתגרים שאתם מתמודדים איתם במדידות, תיאום או ניהול פרויקטים..."
                  />
                </div>

                <div className="flex items-start gap-3">
                  <input
                    type="checkbox"
                    id="consent"
                    name="consent"
                    required
                    className="mt-1 w-4 h-4 text-emerald-600 border-slate-300 rounded focus:ring-emerald-500"
                  />
                  <label htmlFor="consent" className="text-sm text-slate-600 leading-relaxed">
                    אני מסכים לתנאי השימוש ומדיניות הפרטיות ומאשר קבלת מידע שיווקי מ-Inspector Pro *
                  </label>
                </div>

                <button
                  type="submit"
                  className="w-full bg-emerald-600 text-white py-4 px-8 rounded-lg font-semibold hover:bg-emerald-700 hover:scale-105 transition-all duration-200 shadow-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2"
                >
                  <span className="flex items-center justify-center">
                    <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h1m4 0h1m-6 4h1m4 0h1m2-7v12a2 2 0 01-2 2H6a2 2 0 01-2-2V7a2 2 0 012-2h8l4 4z" />
                    </svg>
                    בקשו דמו עכשיו
                  </span>
                </button>

                <div className="text-center">
                  <p className="text-sm text-slate-500">
                    <strong>הבטחה:</strong> נחזור אליכם תוך 24 שעות • ללא התחייבות • דמו חינם לחלוטין
                  </p>
                </div>
              </form>
            </div>
          </div>
        </section>
      </div>
      <CTA />
    </>
  );
}
