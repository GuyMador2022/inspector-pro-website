import Header from "@/components/Header";
import ProductLayout from "@/components/ProductLayout";

export const metadata = {
  title: "מוצרים - Inspector Pro",
  description: "פתרונות מתקדמים לסריקה, המרה ותיעוד של פרויקטי בנייה.",
};

export default function ProductOverview() {
  return (
    <>
      <Header />
      <ProductLayout
        title="המוצר – Reality Capture, 2D→3D ותיאום דיגיטלי"
        subtitle="פייפליין מלא: סריקה → המרה → תיאום בדפדפן, כולל מדידות, חתכים, As-Built Verify ואינטגרציות."
      >
        <div className="grid md:grid-cols-2 gap-8">
          <a className="block p-6 rounded-xl border hover:shadow-lg transition" href="/product/reality-scan">
            <h3 className="text-xl font-semibold">סריקות מציאות</h3>
            <p className="mt-2 text-slate-600">LiDAR/360/רחפן, דיוק גבוה ופורמטים סטנדרטיים.</p>
          </a>
          <a className="block p-6 rounded-xl border hover:shadow-lg transition" href="/product/2d-to-3d">
            <h3 className="text-xl font-semibold">המרת 2D ל-3D</h3>
            <p className="mt-2 text-slate-600">הפקת מודל BIM/IFC מהתוכניות לצורכי תיאום.</p>
          </a>
          <a className="block p-6 rounded-xl border hover:shadow-lg transition" href="/product/digital-coordination">
            <h3 className="text-xl font-semibold">תיאום דיגיטלי בדפדפן</h3>
            <p className="mt-2 text-slate-600">Viewer מהיר, מדידות, חתכים, שכבות והערות.</p>
          </a>
          <a className="block p-6 rounded-xl border hover:shadow-lg transition" href="/product/as-built-verify">
            <h3 className="text-xl font-semibold">As-Built Verify</h3>
            <p className="mt-2 text-slate-600">השוואה לתכנון, זיהוי סטיות והפקת דוחות.</p>
          </a>
          <a className="block p-6 rounded-xl border hover:shadow-lg transition" href="/product/changes-tracking">
            <h3 className="text-xl font-semibold">מעקב שינויים</h3>
            <p className="mt-2 text-slate-600">היסטוריה, גרסאות והשוואות לאורך זמן.</p>
          </a>
          <a className="block p-6 rounded-xl border hover:shadow-lg transition" href="/product/integrations">
            <h3 className="text-xl font-semibold">אינטגרציות</h3>
            <p className="mt-2 text-slate-600">חיבור למערכות קיימות וAPI פתוח.</p>
          </a>
        </div>
      </ProductLayout>
    </>
  );
}
