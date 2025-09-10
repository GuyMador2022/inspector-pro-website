import Header from "@/components/Header";
import CTA from "@/components/CTA";
import "../globals.css";

export const metadata = {
  title: "צור קשר - Inspector Pro",
  description: "צרו קשר עם צוות Inspector Pro לייעוץ, הצעת מחיר או תמיכה טכנית.",
};

export default function Contact() {
  return (
    <>
      <Header />
      <div className="min-h-screen bg-white">
        {/* Hero Section */}
        <section className="py-20 lg:py-24 bg-gradient-to-br from-blue-50 to-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 mb-6">
              צור קשר
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              נשמח לעזור לכם עם כל שאלה או פרויקט. צוות המומחים שלנו כאן כדי לספק 
              פתרונות מותאמים לצרכים הספציפיים שלכם.
            </p>
          </div>
        </section>

        {/* Contact Information & Form */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12">
              
              {/* Contact Information */}
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-8">פרטי התקשרות</h2>
                
                <div className="space-y-8">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <span className="text-blue-600 text-xl">📍</span>
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-2">כתובת המשרד</h3>
                      <p className="text-gray-600">
                        רחוב הטכנולוגיה 15<br />
                        פארק הייטק הרצליה<br />
                        הרצליה 4673304
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <span className="text-green-600 text-xl">📞</span>
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-2">טלפון</h3>
                      <p className="text-gray-600">
                        <a href="tel:+972-9-1234567" className="hover:text-blue-600 transition-colors">
                          09-1234567
                        </a>
                      </p>
                      <p className="text-gray-600">
                        <a href="tel:+972-50-1234567" className="hover:text-blue-600 transition-colors">
                          050-1234567 (נייד)
                        </a>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <span className="text-purple-600 text-xl">✉️</span>
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-2">דוא"ל</h3>
                      <p className="text-gray-600">
                        <a href="mailto:info@inspectorpro.co.il" className="hover:text-blue-600 transition-colors">
                          info@inspectorpro.co.il
                        </a>
                      </p>
                      <p className="text-gray-600">
                        <a href="mailto:support@inspectorpro.co.il" className="hover:text-blue-600 transition-colors">
                          support@inspectorpro.co.il (תמיכה)
                        </a>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <span className="text-orange-600 text-xl">🕒</span>
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-2">שעות פעילות</h3>
                      <p className="text-gray-600">
                        ראשון - חמישי: 08:00 - 18:00<br />
                        שישי: 08:00 - 13:00<br />
                        תמיכה טכנית: 24/7
                      </p>
                    </div>
                  </div>
                </div>

                {/* Social Links */}
                <div className="mt-12">
                  <h3 className="font-semibold text-gray-900 mb-4">עקבו אחרינו</h3>
                  <div className="flex gap-4">
                    <a href="#" className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center text-white hover:bg-blue-700 transition-colors">
                      <span className="text-xl">f</span>
                    </a>
                    <a href="#" className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center text-white hover:bg-blue-600 transition-colors">
                      <span className="text-xl">in</span>
                    </a>
                    <a href="#" className="w-12 h-12 bg-gray-800 rounded-lg flex items-center justify-center text-white hover:bg-gray-900 transition-colors">
                      <span className="text-xl">@</span>
                    </a>
                  </div>
                </div>
              </div>

              {/* Contact Form */}
              <div className="bg-slate-50 p-8 lg:p-12 rounded-2xl">
                <h2 className="text-3xl font-bold text-gray-900 mb-8">שלחו הודעה</h2>
                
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
                      דוא"ל *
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
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-900 mb-2">
                      טלפון
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="050-1234567"
                    />
                  </div>

                  <div>
                    <label htmlFor="company" className="block text-sm font-medium text-gray-900 mb-2">
                      חברה
                    </label>
                    <input
                      type="text"
                      id="company"
                      name="company"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="שם החברה"
                    />
                  </div>

                  <div>
                    <label htmlFor="subject" className="block text-sm font-medium text-gray-900 mb-2">
                      נושא הפנייה *
                    </label>
                    <select
                      id="subject"
                      name="subject"
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="">בחרו נושא</option>
                      <option value="demo">בקשת הדגמה</option>
                      <option value="quote">הצעת מחיר</option>
                      <option value="support">תמיכה טכנית</option>
                      <option value="partnership">שותפות עסקית</option>
                      <option value="other">אחר</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-gray-900 mb-2">
                      הודעה *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={4}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="פרטו על הפרויקט שלכם או השאלה שלכם..."
                    />
                  </div>

                  <div className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      id="privacy"
                      name="privacy"
                      required
                      className="mt-1 w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                    />
                    <label htmlFor="privacy" className="text-sm text-gray-600">
                      אני מסכים לתנאי השימוש ומדיניות הפרטיות ומאשר קבלת מידע שיווקי מ-Inspector Pro
                    </label>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-blue-600 text-white py-3 px-8 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
                  >
                    שלח הודעה
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>

        {/* Map Section */}
        <section className="py-20 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">המיקום שלנו</h2>
              <p className="text-xl text-gray-600">
                בלב פארק הייטק הרצליה - נגישים ונוחים להגעה
              </p>
            </div>
            <div className="bg-gray-200 rounded-2xl h-96 flex items-center justify-center">
              <div className="text-center">
                <span className="text-6xl mb-4 block">🗺️</span>
                <p className="text-gray-600">כאן תהיה מפה אינטראקטיבית</p>
                <p className="text-gray-500 text-sm mt-2">Google Maps / Waze Integration</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
