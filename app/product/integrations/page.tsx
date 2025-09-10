import Header from "@/components/Header";
import ProductLayout from "@/components/ProductLayout";
import FeatureList from "@/components/FeatureList";
import FAQ from "@/components/FAQ";
import "../../globals.css";

export const metadata = {
  title: "אינטגרציות - Inspector Pro",
  description: "חיבורים עם תוכנות מובילות בתחום וסנכרון נתונים אוטומטי.",
};

export default function Integrations() {
  return (
    <>
      <Header />
      <ProductLayout
        title="אינטגרציות"
        subtitle="חיבורים עם תוכנות מובילות בתחום — סנכרון נתונים אוטומטי ותהליכי עבודה חלקים."
      >
        <div className="grid md:grid-cols-2 gap-8 items-center mb-10">
          <div className="aspect-video rounded-xl border bg-slate-50 grid place-items-center">🔗 Integrations</div>
          <div>
            <ul className="list-disc ms-5 text-slate-700 space-y-2">
              <li>Revit, AutoCAD, Tekla Structures</li>
              <li>Bentley MicroStation</li>
              <li>Trimble, Leica מכשירי מדידה</li>
              <li>API פתוחות לפיתוח מותאם אישית</li>
            </ul>
          </div>
        </div>

        <FeatureList
          items={[
            { title: "Autodesk Suite", desc: "Autodesk Revit ו-AutoCAD" },
            { title: "Tekla Structures", desc: "אינטגרציה מלאה עם Tekla" },
            { title: "Bentley MicroStation", desc: "תמיכה בפלטפורמת Bentley" },
            { title: "Trimble FieldLink", desc: "חיבור למכשירי Trimble" },
            { title: "Leica Cyclone", desc: "עבודה עם נתוני Leica" },
            { title: "API פתוחות", desc: "API ו-SDK לפיתוח מותאם אישית" },
          ]}
        />

        <FAQ
          items={[
            {
              q: "איך מתבצעת האינטגרציה?",
              a: "האינטגרציה מתבצעת באמצעות API ותוספים מיוחדים שמסנכרנים נתונים בזמן אמת.",
            },
            {
              q: "האם יש תמיכה בפורמטים פתוחים?",
              a: "כן, הפלטפורמה תומכת בפורמטים כמו IFC, BCF, DWG וכן בייצוא לפורמטים נפוצים.",
            },
          ]}
        />
      </ProductLayout>
    </>
  );
}
