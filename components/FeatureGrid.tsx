import React from "react";

export default function FeatureGrid() {
  const features = [
    {
      icon: (
        <svg className="w-6 h-6 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
        </svg>
      ),
      title: "סריקות לייזר LiDAR לפרויקטי תשתית",
      description: "טכנולוגיית LiDAR מתקדמת, סריקות 360° ורחפנים לדיוק מירבי בכל סוג פרויקט תשתית ובנייה",
      color: "emerald"
    },
    {
      icon: (
        <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4" />
        </svg>
      ),
      title: "המרת תוכניות DWG ל-מודל BIM",
      description: "המרה אוטומטית של תוכניות דו-ממדיות למודל BIM תלת-ממדי מלא עם נתוני מידע מתקדמים",
      color: "blue"
    },
    {
      icon: (
        <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      ),
      title: "תיאום דיגיטלי בדפדפן",
      description: "פלטפורמת שיתוף ותיאום בזמן אמת בדפדפן עם כלי מדידה מתקדמים וללא התקנת תוכנה",
      color: "purple"
    },
    {
      icon: (
        <svg className="w-6 h-6 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      title: "Digital Twin לצוותי תחזוקה",
      description: "מודל דיגיטלי מתעדכן לתחזוקה מונעת, השוואה לתכנון וזיהוי סטיות עם דוחות מפורטים",
      color: "orange"
    },
    {
      icon: (
        <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      ),
      title: "מעקב שינויים ובקרת איכות",
      description: "היסטוריה מלאה של השינויים בפרויקט, השוואות בין נקודות זמן ובקרת איכות אוטומטית",
      color: "red"
    },
    {
      icon: (
        <svg className="w-6 h-6 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
        </svg>
      ),
      title: "אינטגרציות עם מערכות קיימות",
      description: "חיבור חלק לכל המערכות הקיימות: Autodesk, Bentley, Trimble ועוד, ללא שינוי בתהליכי העבודה",
      color: "teal"
    }
  ];

  const getColorClasses = (color: string) => {
    const colorMap: { [key: string]: { bg: string; text: string; hover: string } } = {
      emerald: { bg: "bg-emerald-100", text: "text-emerald-600", hover: "hover:bg-emerald-50" },
      blue: { bg: "bg-blue-100", text: "text-blue-600", hover: "hover:bg-blue-50" },
      purple: { bg: "bg-purple-100", text: "text-purple-600", hover: "hover:bg-purple-50" },
      orange: { bg: "bg-orange-100", text: "text-orange-600", hover: "hover:bg-orange-50" },
      red: { bg: "bg-red-100", text: "text-red-600", hover: "hover:bg-red-50" },
      teal: { bg: "bg-teal-100", text: "text-teal-600", hover: "hover:bg-teal-50" }
    };
    return colorMap[color] || colorMap.emerald;
  };

  return (
    <section id="main-content" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
            הפתרון המלא לפרויקטי BIM ותשתית
          </h2>
          <p className="text-xl md:text-2xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            מסריקת מציאות למודל BIM מושלם בתהליך אחיד. 
            <span className="text-emerald-600 font-semibold"> חיסכון של עד 70% בזמן תכנון</span>
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const colorClasses = getColorClasses(feature.color);
            return (
              <div 
                key={index}
                className={`group p-8 border border-slate-200 rounded-xl hover:shadow-xl transition-all duration-300 hover:scale-105 ${colorClasses.hover} h-full flex flex-col`}
              >
                <div className={`w-14 h-14 ${colorClasses.bg} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-200`}>
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold mb-4 text-slate-900 leading-tight">
                  {feature.title}
                </h3>
                <p className="text-slate-600 leading-relaxed flex-grow">
                  {feature.description}
                </p>
                <div className="mt-6 pt-4 border-t border-slate-100">
                  <a 
                    href={`/product/${feature.title.toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]/g, '')}`}
                    className={`inline-flex items-center text-sm font-semibold ${colorClasses.text} hover:underline focus:outline-none focus:ring-2 focus:ring-current focus:ring-offset-2 rounded`}
                  >
                    למידע נוסף
                    <svg className="w-4 h-4 mr-1 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {/* Statistics Section */}
        <div className="mt-20 bg-gradient-to-r from-emerald-50 to-blue-50 rounded-2xl p-8 md:p-12">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl md:text-5xl font-bold text-emerald-600 mb-2">70%</div>
              <div className="text-slate-600 font-semibold">חיסכון בזמן תכנון</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold text-blue-600 mb-2">500+</div>
              <div className="text-slate-600 font-semibold">פרויקטים מוצלחים</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold text-purple-600 mb-2">99.9%</div>
              <div className="text-slate-600 font-semibold">דיוק מדידות</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
