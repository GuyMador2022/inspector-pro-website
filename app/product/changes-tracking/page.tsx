import Header from "@/components/Header";
import ProductLayout from "@/components/ProductLayout";
import FeatureList from "@/components/FeatureList";
import FAQ from "@/components/FAQ";
import "../../globals.css";

export const metadata = {
  title: "מעקב שינויים - Inspector Pro",
  description: "גרסאות, היסטוריה והשוואות בין נקודות זמן לזיהוי מה השתנה ומתי בפרויקט.",
};

export default function ChangesTracking() {
  return (
    <>
      <Header />
      <ProductLayout
        title="מעקב שינויים"
        subtitle="גרסאות, היסטוריה והשוואות בין נקודות זמן — כדי להבין מה השתנה ומתי."
      >
        <div className="grid md:grid-cols-2 gap-8 items-center mb-10">
          <div className="aspect-video rounded-xl border bg-slate-50 grid place-items-center">
            <div className="text-center">
              <div className="text-3xl mb-2">📊📈</div>
              <p className="text-sm text-gray-600">T0 → T1 → T2</p>
              <p className="text-xs text-gray-500">Timeline Analysis</p>
            </div>
          </div>
          <div>
            <ul className="list-disc ms-5 text-slate-700 space-y-2">
              <li>Time-slices למודלים וענני נקודות מרובי זמן</li>
              <li>השוואה חזותית עם Highlight אוטומטי לשינויים</li>
              <li>דוחות השוואה מפורטים עם מטריקות מדויקות</li>
              <li>התראות חכמות על שינויים מעל סף מוגדר</li>
              <li>ניתוח טרנדים והתפתחות הפרויקט לאורך זמן</li>
            </ul>
          </div>
        </div>

        {/* Timeline Visualization */}
        <div className="bg-gradient-to-r from-blue-50 to-green-50 p-8 rounded-xl mb-12">
          <h3 className="text-xl font-semibold text-gray-900 mb-6 text-center">ציר זמן ויזואלי לשינויים</h3>
          <div className="flex justify-between items-center">
            <div className="text-center flex-1">
              <div className="w-16 h-16 bg-blue-500 rounded-full mx-auto mb-2 flex items-center justify-center text-white font-bold">
                T0
              </div>
              <p className="text-sm font-medium">מצב התחלתי</p>
              <p className="text-xs text-gray-600">סקן בסיס</p>
            </div>
            <div className="flex-1 h-0.5 bg-gradient-to-r from-blue-500 to-green-500 mx-4"></div>
            <div className="text-center flex-1">
              <div className="w-16 h-16 bg-green-500 rounded-full mx-auto mb-2 flex items-center justify-center text-white font-bold">
                T1
              </div>
              <p className="text-sm font-medium">מצב ביניים</p>
              <p className="text-xs text-gray-600">עדכונים חלקיים</p>
            </div>
            <div className="flex-1 h-0.5 bg-gradient-to-r from-green-500 to-purple-500 mx-4"></div>
            <div className="text-center flex-1">
              <div className="w-16 h-16 bg-purple-500 rounded-full mx-auto mb-2 flex items-center justify-center text-white font-bold">
                T2
              </div>
              <p className="text-sm font-medium">מצב נוכחי</p>
              <p className="text-xs text-gray-600">סיום שלב</p>
            </div>
          </div>
        </div>

        {/* Change Detection Methods */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <div className="bg-red-50 p-6 rounded-xl">
            <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mb-4">
              <span className="text-red-600 text-xl">➖</span>
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">זיהוי הסרות</h3>
            <p className="text-gray-600 text-sm">
              איתור רכיבים או אזורים שהוסרו מהמודל בין נקודות זמן שונות.
            </p>
          </div>
          <div className="bg-green-50 p-6 rounded-xl">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
              <span className="text-green-600 text-xl">➕</span>
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">זיהוי הוספות</h3>
            <p className="text-gray-600 text-sm">
              איתור רכיבים חדשים או הרחבות שנוספו למודל מהסקן הקודם.
            </p>
          </div>
          <div className="bg-blue-50 p-6 rounded-xl">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
              <span className="text-blue-600 text-xl">🔄</span>
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">זיהוי שינויים</h3>
            <p className="text-gray-600 text-sm">
              איתור שינויים בגיאומטריה, מיקום או תכונות של רכיבים קיימים.
            </p>
          </div>
        </div>

        <FeatureList
          items={[
            { title: "השוואות Timeline", desc: "השוואות Time-based בין גרסאות שונות" },
            { title: "זיהוי שינויים", desc: "זיהוי הוספות, הסרות ושינויים אוטומטי" },
            { title: "ניתוח אזורי", desc: "מדידת רגישות שינויים לפי אזורים" },
            { title: "מיפוי היסטורי", desc: "גרסאות ומיפוי היסטורי מלא" },
            { title: "התראות חכמות", desc: "התראות אוטומטיות על שינויים" },
            { title: "דוחות מפורטים", desc: "דוחות השוואה מפורטים עם מטריקות" },
          ]}
        />

        <FAQ
          items={[
            {
              q: "איך מזהים שינויים במודל התלת-ממדי?",
              a: "המערכת משווה ענני נקודות בנקודות זמן שונות ומזהה הבדלים גיאומטריים, כולל הוספות, הסרות ושינויי מיקום.",
            },
            {
              q: "כמה רגישה הזיהוי לשינויים קטנים?",
              a: "הרגישות ניתנת להתאמה והמערכת יכולה לזהות שינויים במידע של מילימטרים, תלוי ברזולוציית הסקן המקורית.",
            },
          ]}
        />
      </ProductLayout>
    </>
  );
}
