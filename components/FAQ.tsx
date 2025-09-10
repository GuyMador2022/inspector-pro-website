"use client";

import React, { useState } from "react";

interface FAQItem {
  q: string;
  a: string;
}

interface FAQProps {
  items?: FAQItem[];
  title?: string;
}

const defaultFAQItems: FAQItem[] = [
  {
    q: "מה זה סריקות לייזר LiDAR לפרויקטי תשתית?",
    a: "סריקת LiDAR היא טכנולוגיה מתקדמת הלוכדת מיליוני נקודות תלת-ממדיות של מבנים ואתרי בנייה. התוצאה היא מודל דיגיטלי מדויק שמאפשר תכנון מדויק יותר וחיסכון של עד 70% בזמן תכנון."
  },
  {
    q: "איך עובדת המרת תוכניות DWG ל-מודל BIM?",
    a: "הפלטפורמה שלנו ממירה אוטומטית תוכניות דו-ממדיות (DWG) למודל BIM תלת-ממדי מלא. התהליך כולל זיהוי אוטומטי של אלמנטים, יצירת גיאומטריה תלת-ממדית והוספת נתוני מידע נדרשים לתכנון ותחזוקה."
  },
  {
    q: "מה היתרונות של Digital Twin לצוותי תחזוקה?",
    a: "Digital Twin מספק לצוותי תחזוקה גישה לייצוג דיגיטלי מדויק של המבנה בזמן אמת. זה מאפשר תכנון תחזוקה מונעת, איתור בעיות מהיר יותר וחיסכון משמעותי בעלויות תחזוקה."
  },
  {
    q: "האם תיאום דיגיטלי בדפדפן דורש התקנת תוכנה?",
    a: "לא! הפלטפורמה שלנו פועלת במלואה בדפדפן האינטרנט ללא צורך בהתקנת תוכנה נוספת. זה מאפשר שיתוף פעולה מיידי בין כל חברי הצוות מכל מקום."
  },
  {
    q: "איזה סוגי קבצים נתמכים במערכת?",
    a: "המערכת תומכת במגוון רחב של פורמטים: DWG, DXF, IFC, RVT (Revit), PDF, ענני נקודות (LAS, LAZ), ועוד. התמיכה הרחבה מבטיחה אינטגרציה חלקה עם הכלים הקיימים שלכם."
  }
];

export default function FAQ({ items = defaultFAQItems, title = "שאלות נפוצות" }: FAQProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleItem = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  // FAQ Schema for SEO
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": items.map((item) => ({
      "@type": "Question",
      "name": item.q,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": item.a
      }
    }))
  };

  return (
    <section className="py-16 bg-slate-50">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <div className="max-w-4xl mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-slate-900 mb-12">
          {title}
        </h2>
        <div className="space-y-4">
          {items.map((item, index) => (
            <div key={index} className="bg-white rounded-lg shadow-sm border border-slate-200">
              <button
                className="w-full px-6 py-4 text-right flex justify-between items-center hover:bg-slate-50 transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2"
                onClick={() => toggleItem(index)}
                aria-expanded={openIndex === index}
                aria-controls={`faq-answer-${index}`}
              >
                <span className="text-lg font-semibold text-slate-900">
                  {item.q}
                </span>
                <svg
                  className={`w-5 h-5 text-slate-500 transition-transform duration-200 ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {openIndex === index && (
                <div
                  id={`faq-answer-${index}`}
                  className="px-6 pb-4 text-slate-600 leading-relaxed"
                  role="region"
                  aria-labelledby={`faq-question-${index}`}
                >
                  {item.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
