import Header from "@/components/Header";
import ProductLayout from "@/components/ProductLayout";
import FeatureList from "@/components/FeatureList";
import HighlightStat from "@/components/HighlightStat";
import FAQ from "@/components/FAQ";
import "../../globals.css";

export const metadata = {
  title: "סריקות מציאות - Inspector Pro",
  description: "סריקות LiDAR, 360° ורחפן איכותיות עם דיוק של 2-3 מ\"מ. עיבוד תוך 24-48 שעות.",
};

export default function RealityScan() {
  return (
    <>
      <Header />
      <ProductLayout
        title="סריקות מציאות (Reality Capture)"
        subtitle="סריקות לייזר LiDAR, 360° ורחפן — ייבוא ועיבוד לפורמטים תעשייתיים."
      >
        <div className="grid md:grid-cols-2 gap-8 items-center mb-10">
          <div className="aspect-video rounded-xl border bg-slate-50 grid place-items-center">📡 🚁 📐</div>
          <div>
            <p className="text-slate-700">
              אנו מתאימים את שיטת הסריקה (קרקעית/אווירית/משולבת) ליעדי הפרויקט, ומספקים ענני נקודות ברזולוציה גבוהה.
            </p>
            <ul className="mt-4 list-disc ms-5 text-slate-700">
              <li>קבצים: LAS/LAZ/E57, Ortho, Mesh</li>
              <li>דיוק וסבילות מדידה מוגדרים מראש</li>
              <li>SLA לעיבוד ומסירת נתונים</li>
            </ul>
          </div>
        </div>

        <FeatureList
          items={[
            { title: "דיוק גבוה", desc: "כיול, רפרנסינג וקואורדינטות תואמות." },
            { title: "Multi-Source", desc: "שילוב LiDAR+360+רחפן לסיקור מלא." },
            { title: "איכות נתונים", desc: "סינון רעשים, ניקוי ויישור לענן אחיד." },
          ]}
        />

        <div className="mt-10">
          <HighlightStat
            items={[
              { value: "3–10 מ״מ", label: "דיוק טיפוסי" },
              { value: "48–72 ש׳", label: "SLA לעיבוד ראשוני" },
              { value: "100+ GB", label: "תמיכה בנפחי ענן גדולים" },
            ]}
          />
        </div>

        <FAQ
          items={[
            { q: "אילו פורמטים נתמכים?", a: "LAS/LAZ/E57 ל-Point Cloud, GLB/OBJ לרשתות, TIFF ל-Ortho." },
            { q: "האם אפשר אופליין?", a: "כן. צפייה/סינכרון יתבצעו עם התחברות." },
          ]}
        />
      </ProductLayout>
    </>
  );
}
