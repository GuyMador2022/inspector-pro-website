import Header from "@/components/Header";
import "../globals.css";

export const metadata = {
  title: "התחילו עכשיו - Inspector Pro",
  description: "הצטרפו ל-Inspector Pro והתחילו להשתמש בפלטפורמה המתקדמת לסריקת מציאות ותיאום דיגיטלי.",
};

export default function Signup() {
  return (
    <>
      <Header />
      <div className="min-h-screen bg-white">
        {/* Hero Section */}
        <section className="py-20 lg:py-24 bg-gradient-to-br from-blue-50 to-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 mb-6">
              התחילו עכשיו
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed mb-8">
              הצטרפו לפלטפורמת Inspector Pro והתחילו לחוות את העתיד של 
              סריקת מציאות ותיאום דיגיטלי.
            </p>
          </div>
        </section>

        {/* Plans */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">בחרו את התוכנית המתאימה לכם</h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                תוכניות גמישות שמתאימות לכל גודל ארגון
              </p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {/* Starter Plan */}
              <div className="bg-white border border-gray-200 rounded-2xl p-8 relative">
                <div className="text-center">
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">Starter</h3>
                  <div className="mb-6">
                    <span className="text-4xl font-bold text-gray-900">₪2,990</span>
                    <span className="text-gray-600">/חודש</span>
                  </div>
                  <p className="text-gray-600 mb-8">מושלם לקבלנים קטנים וצוותי פרויקטים</p>
                </div>
                
                <ul className="space-y-3 mb-8">
                  <li className="flex items-center gap-3">
                    <span className="w-5 h-5 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-sm">✓</span>
                    <span className="text-gray-700">עד 5 פרויקטים פעילים</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="w-5 h-5 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-sm">✓</span>
                    <span className="text-gray-700">10GB אחסון ענן</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="w-5 h-5 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-sm">✓</span>
                    <span className="text-gray-700">סריקות בסיסיות</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="w-5 h-5 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-sm">✓</span>
                    <span className="text-gray-700">תיאום דיגיטלי בדפדפן</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="w-5 h-5 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-sm">✓</span>
                    <span className="text-gray-700">תמיכה במייל</span>
                  </li>
                </ul>
                
                <button className="w-full bg-blue-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
                  התחילו ניסיון חינם
                </button>
              </div>

              {/* Professional Plan */}
              <div className="bg-white border-2 border-blue-500 rounded-2xl p-8 relative">
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-blue-500 text-white px-4 py-2 rounded-full text-sm font-medium">מומלץ</span>
                </div>
                <div className="text-center">
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">Professional</h3>
                  <div className="mb-6">
                    <span className="text-4xl font-bold text-gray-900">₪8,990</span>
                    <span className="text-gray-600">/חודש</span>
                  </div>
                  <p className="text-gray-600 mb-8">לחברות בינוניות ופרויקטים מורכבים</p>
                </div>
                
                <ul className="space-y-3 mb-8">
                  <li className="flex items-center gap-3">
                    <span className="w-5 h-5 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-sm">✓</span>
                    <span className="text-gray-700">פרויקטים ללא הגבלה</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="w-5 h-5 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-sm">✓</span>
                    <span className="text-gray-700">100GB אחסון ענן</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="w-5 h-5 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-sm">✓</span>
                    <span className="text-gray-700">כל סוגי הסריקות</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="w-5 h-5 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-sm">✓</span>
                    <span className="text-gray-700">המרת 2D ל-3D</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="w-5 h-5 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-sm">✓</span>
                    <span className="text-gray-700">מעקב שינויים</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="w-5 h-5 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-sm">✓</span>
                    <span className="text-gray-700">אינטגרציות BIM</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="w-5 h-5 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-sm">✓</span>
                    <span className="text-gray-700">תמיכה טלפונית</span>
                  </li>
                </ul>
                
                <button className="w-full bg-blue-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
                  התחילו ניסיון חינם
                </button>
              </div>

              {/* Enterprise Plan */}
              <div className="bg-white border border-gray-200 rounded-2xl p-8 relative">
                <div className="text-center">
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">Enterprise</h3>
                  <div className="mb-6">
                    <span className="text-4xl font-bold text-gray-900">מותאם</span>
                  </div>
                  <p className="text-gray-600 mb-8">לארגונים גדולים עם צרכים מיוחדים</p>
                </div>
                
                <ul className="space-y-3 mb-8">
                  <li className="flex items-center gap-3">
                    <span className="w-5 h-5 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-sm">✓</span>
                    <span className="text-gray-700">הכל מ-Professional</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="w-5 h-5 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-sm">✓</span>
                    <span className="text-gray-700">אחסון ללא הגבלה</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="w-5 h-5 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-sm">✓</span>
                    <span className="text-gray-700">פיתוחים מותאמים</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="w-5 h-5 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-sm">✓</span>
                    <span className="text-gray-700">אבטחה מתקדמת</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="w-5 h-5 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-sm">✓</span>
                    <span className="text-gray-700">מנהל חשבון ייעודי</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="w-5 h-5 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-sm">✓</span>
                    <span className="text-gray-700">הדרכות והכשרות</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="w-5 h-5 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-sm">✓</span>
                    <span className="text-gray-700">תמיכה 24/7</span>
                  </li>
                </ul>
                
                <button className="w-full border border-blue-600 text-blue-600 py-3 px-6 rounded-lg font-semibold hover:bg-blue-50 transition-colors">
                  צרו קשר
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Trial Benefits */}
        <section className="py-20 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">ניסיון חינם ל-14 יום</h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                נסו את כל התכונות ללא התחייבות. לא נדרש כרטיס אשראי.
              </p>
            </div>
            
            <div className="grid md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-blue-600 text-2xl">🚀</span>
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">התחלה מיידית</h3>
                <p className="text-gray-600 text-sm">התחילו להשתמש תוך דקות</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-green-600 text-2xl">💳</span>
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">ללא כרטיס אשראי</h3>
                <p className="text-gray-600 text-sm">נסו חינם ללא התחייבות</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-purple-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-purple-600 text-2xl">🎯</span>
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">כל התכונות</h3>
                <p className="text-gray-600 text-sm">גישה מלאה לכל היכולות</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-orange-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-orange-600 text-2xl">🤝</span>
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">תמיכה מלאה</h3>
                <p className="text-gray-600 text-sm">צוות התמיכה שלנו כאן לעזור</p>
              </div>
            </div>
          </div>
        </section>

        {/* Signup Form */}
        <section className="py-20">
          <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">התחילו ניסיון חינם עכשיו</h2>
              <p className="text-xl text-gray-600">
                הירשמו ותקבלו גישה מיידית לפלטפורמה
              </p>
            </div>
            
            <div className="bg-slate-50 p-8 lg:p-12 rounded-2xl">
              <form className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="firstName" className="block text-sm font-medium text-gray-900 mb-2">
                      שם פרטי *
                    </label>
                    <input
                      type="text"
                      id="firstName"
                      name="firstName"
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="הכניסו שם פרטי"
                    />
                  </div>
                  <div>
                    <label htmlFor="lastName" className="block text-sm font-medium text-gray-900 mb-2">
                      שם משפחה *
                    </label>
                    <input
                      type="text"
                      id="lastName"
                      name="lastName"
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="הכניסו שם משפחה"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-900 mb-2">
                    דוא"ל עסקי *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="example@company.com"
                  />
                </div>

                <div>
                  <label htmlFor="company" className="block text-sm font-medium text-gray-900 mb-2">
                    חברה *
                  </label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="שם החברה"
                  />
                </div>

                <div>
                  <label htmlFor="password" className="block text-sm font-medium text-gray-900 mb-2">
                    סיסמה *
                  </label>
                  <input
                    type="password"
                    id="password"
                    name="password"
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="בחרו סיסמה חזקה"
                  />
                </div>

                <div>
                  <label htmlFor="plan" className="block text-sm font-medium text-gray-900 mb-2">
                    תוכנית *
                  </label>
                  <select
                    id="plan"
                    name="plan"
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">בחרו תוכנית</option>
                    <option value="starter">Starter - ₪2,990/חודש</option>
                    <option value="professional">Professional - ₪8,990/חודש</option>
                    <option value="enterprise">Enterprise - צרו קשר</option>
                  </select>
                </div>

                <div className="flex items-start gap-3">
                  <input
                    type="checkbox"
                    id="terms"
                    name="terms"
                    required
                    className="mt-1 w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                  />
                  <label htmlFor="terms" className="text-sm text-gray-600">
                    אני מסכים ל<a href="/terms" className="text-blue-600 hover:underline">תנאי השימוש</a> ול<a href="/privacy" className="text-blue-600 hover:underline">מדיניות הפרטיות</a>
                  </label>
                </div>

                <div className="flex items-start gap-3">
                  <input
                    type="checkbox"
                    id="newsletter"
                    name="newsletter"
                    className="mt-1 w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                  />
                  <label htmlFor="newsletter" className="text-sm text-gray-600">
                    אני מעוניין לקבל עדכונים על מוצרים וטיפים מ-Inspector Pro
                  </label>
                </div>

                <button
                  type="submit"
                  className="w-full bg-blue-600 text-white py-3 px-8 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
                >
                  התחילו ניסיון חינם ל-14 יום
                </button>
              </form>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
