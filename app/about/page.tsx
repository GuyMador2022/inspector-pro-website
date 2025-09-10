import Header from "@/components/Header";
import CTA from "@/components/CTA";
import "../globals.css";

export const metadata = {
  title: "אודות - Inspector Pro",
  description: "הכירו את Inspector Pro - הפלטפורמה המובילה לסריקת מציאות ותיאום דיגיטלי.",
};

export default function About() {
  return (
    <>
      <Header />
      <div className="min-h-screen bg-white">
        {/* Hero Section */}
        <section className="py-20 lg:py-24 bg-gradient-to-br from-blue-50 to-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 mb-6">
              אודות Inspector Pro
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              אנחנו חברה ישראלית החלוצה בתחום טכנולוגיות Reality Capture ותיאום דיגיטלי. 
              המטרה שלנו היא לשנות את אופן העבודה בתעשיות הבנייה, התשתיות והתכנון.
            </p>
          </div>
        </section>

        {/* Company Story */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-6">הסיפור שלנו</h2>
                <div className="space-y-4 text-gray-600 leading-relaxed">
                  <p>
                    Inspector Pro נוסדה מתוך הבנה שהתעשייה זקוקה לפתרונות דיגיטליים מתקדמים 
                    שיאפשרו עבודה מדויקת, יעילה ומתואמת בין כל הגורמים בפרויקט.
                  </p>
                  <p>
                    החל מסריקות תלת-ממדיות מדויקות ועד לתיאום דיגיטלי בזמן אמת, 
                    אנחנו מספקים פלטפורמה אחידה שמחברת בין העולם הפיזי לדיגיטלי.
                  </p>
                  <p>
                    הצוות שלנו מורכב ממהנדסים, אדריכלים ומומחי טכנולוגיה עם ניסיון רב שנים 
                    בתחומי BIM, מדידות וניהול פרויקטים מורכבים.
                  </p>
                </div>
              </div>
              <div className="bg-slate-100 rounded-2xl p-8 lg:p-12">
                <div className="space-y-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">
                      2020
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">הקמת החברה</h4>
                      <p className="text-gray-600">תחילת הדרך עם חזון ברור</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">
                      50+
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">פרויקטים</h4>
                      <p className="text-gray-600">פרויקטים מוצלחים ברחבי הארץ</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">
                      24/7
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">תמיכה</h4>
                      <p className="text-gray-600">שירות ותמיכה מקצועית</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-20 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">הערכים שלנו</h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                האמונות והעקרונות שמנחים אותנו בכל פעילות
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-white p-8 rounded-xl border border-gray-100">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-6">
                  <span className="text-blue-600 text-2xl">🎯</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">דיוק ואמינות</h3>
                <p className="text-gray-600">
                  אנחנו מתחייבים לספק נתונים מדויקים ואמינים שעליהם ניתן לסמוך 
                  בקבלת החלטות קריטיות בפרויקט.
                </p>
              </div>
              <div className="bg-white p-8 rounded-xl border border-gray-100">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-6">
                  <span className="text-green-600 text-2xl">🚀</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">חדשנות מתמדת</h3>
                <p className="text-gray-600">
                  אנחנו תמיד בחזית הטכנולוגיה, מפתחים ומשלבים פתרונות חדשניים 
                  שמשפרים את תהליכי העבודה.
                </p>
              </div>
              <div className="bg-white p-8 rounded-xl border border-gray-100">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-6">
                  <span className="text-purple-600 text-2xl">🤝</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">שותפות ושירות</h3>
                <p className="text-gray-600">
                  אנחנו רואים בלקוחותינו שותפים לדרך ומתחייבים לספק שירות מקצועי 
                  ותמיכה מלאה לאורך כל הפרויקט.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Team */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">הצוות שלנו</h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                מומחים מנוסים בתחומי הנדסה, אדריכלות וטכנולוגיה
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="w-24 h-24 bg-blue-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-blue-600 text-2xl font-bold">א.ר</span>
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">אבי רוזן</h4>
                <p className="text-gray-600 text-sm">מנהל טכנולוגיות</p>
                <p className="text-gray-500 text-sm mt-2">15+ שנות ניסיון בפיתוח</p>
              </div>
              <div className="text-center">
                <div className="w-24 h-24 bg-green-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-green-600 text-2xl font-bold">ש.כ</span>
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">שרון כהן</h4>
                <p className="text-gray-600 text-sm">מנהלת פרויקטים</p>
                <p className="text-gray-500 text-sm mt-2">מומחית BIM ותיאום</p>
              </div>
              <div className="text-center">
                <div className="w-24 h-24 bg-purple-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-purple-600 text-2xl font-bold">ד.ל</span>
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">דני לוי</h4>
                <p className="text-gray-600 text-sm">מהנדס ראשי</p>
                <p className="text-gray-500 text-sm mt-2">מומחה מדידות וסריקות</p>
              </div>
              <div className="text-center">
                <div className="w-24 h-24 bg-orange-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-orange-600 text-2xl font-bold">מ.ש</span>
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">מיכל שמעון</h4>
                <p className="text-gray-600 text-sm">מנהלת חווית לקוח</p>
                <p className="text-gray-500 text-sm mt-2">תמיכה ושירות מקצועי</p>
              </div>
            </div>
          </div>
        </section>

        <CTA />
      </div>
    </>
  );
}
