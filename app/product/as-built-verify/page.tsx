import Header from "@/components/Header";
import ProductLayout from "@/components/ProductLayout";
import FeatureList from "@/components/FeatureList";
import FAQ from "@/components/FAQ";
import "../../globals.css";

export const metadata = {
  title: "אימות as-built - Inspector Pro",
  description: "השוואה בין תוכניות למצב בפועל לזיהוי סטיות ואימות התאמה.",
};

export default function AsBuiltVerify() {
  return (
    <>
      <Header />
      <ProductLayout
        title="אימות as-built"
        subtitle="השוואה בין תוכניות למצב בפועל — לזיהוי סטיות ואימות התאמה."
      >
        <div className="grid md:grid-cols-2 gap-8 items-center mb-10">
          <div className="aspect-video rounded-xl border bg-slate-50 grid place-items-center">Plans ↔ Reality</div>
          <div>
            <ul className="list-disc ms-5 text-slate-700 space-y-2">
              <li>השוואה אוטומטית תוכניות מול סקן</li>
              <li>זיהוי וסימון סטיות</li>
              <li>דוחות אימות מפורטים</li>
              <li>בקרת איכות בביצוע</li>
            </ul>
          </div>
        </div>

        <FeatureList
          items={[
            { title: "השוואה מדויקת", desc: "השוואה בין תוכניות למצב בפועל" },
            { title: "זיהוי אוטומטי", desc: "זיהוי אוטומטי של סטיות" },
            { title: "מדידת סטיות", desc: "מדידת רמות סטייה במילימטרים" },
            { title: "דוחות מפורטים", desc: "דוחות אימות התאמה מפורטים" },
            { title: "סימון ויזואלי", desc: "סימון ויזואלי של אי-התאמות" },
            { title: "אינטגרציה", desc: "אינטגרציה עם תוכנות BIM מובילות" },
          ]}
        />

        <FAQ
          items={[
            {
              q: "איך מתבצעת ההשוואה?",
              a: "המערכת משווה את המודל התלת-ממדי שנסרק למול התוכניות המקוריות ומזהה הבדלים גיאומטריים.",
            },
            {
              q: "מה רמת הדיוק של זיהוי הסטיות?",
              a: "הדיוק תלוי ברזולוציית הסקן, אך המערכת יכולה לזהות סטיות של כמה מילימטרים.",
            },
          ]}
        />
      </ProductLayout>
    </>
  );
}
