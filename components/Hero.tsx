import React from "react";

export default function Hero() {
  return (
    <section className="bg-gradient-to-b from-slate-900 to-slate-800 text-white py-20 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='1'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}></div>
      </div>
      
      <div className="max-w-6xl mx-auto px-6 text-center relative">
        {/* Skip Link for Accessibility */}
        <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:top-0 focus:left-0 bg-emerald-600 text-white p-2 rounded">
          דלג לתוכן
        </a>
        
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
          תיאום דיגיטלי בדפדפן <br />
          <span className="text-emerald-400">לפרויקטי תשתית</span>
        </h1>
        
        <p className="text-xl md:text-2xl text-slate-300 mb-8 max-w-4xl mx-auto leading-relaxed">
          סריקות לייזר LiDAR, המרת תוכניות DWG ל-מודל BIM ו-Digital Twin לצוותי תחזוקה. 
          <strong className="text-emerald-300"> חיסכון של עד 70% בזמן תכנון.</strong>
        </p>

        {/* Before/After Visual Concept */}
        <div className="mb-12 max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="bg-slate-700/50 rounded-lg p-6 border border-slate-600">
              <h3 className="text-lg font-semibold mb-3 text-slate-300">לפני - תוכניות 2D</h3>
              <div className="aspect-video bg-slate-600 rounded flex items-center justify-center">
                <svg className="w-16 h-16 text-slate-400" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M3 3h18v18H3V3zm2 2v14h14V5H5zm2 2h10v2H7V7zm0 4h10v2H7v-2zm0 4h7v2H7v-2z"/>
                </svg>
              </div>
            </div>
            
            <div className="bg-emerald-800/30 rounded-lg p-6 border border-emerald-500/50">
              <h3 className="text-lg font-semibold mb-3 text-emerald-300">אחרי - מודל BIM תלת-ממדי</h3>
              <div className="aspect-video bg-emerald-700/50 rounded flex items-center justify-center">
                <svg className="w-16 h-16 text-emerald-400" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2L2 7v10c0 5.55 3.84 9.74 9 11 5.16-1.26 9-5.45 9-11V7l-10-5z"/>
                </svg>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a 
            href="/demo" 
            className="inline-flex items-center justify-center px-8 py-4 bg-emerald-600 text-white font-semibold rounded-lg hover:bg-emerald-700 hover:scale-105 transition-all duration-200 shadow-lg focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:ring-offset-2 focus:ring-offset-slate-900"
          >
            <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h1m4 0h1m-6 4h1m4 0h1m2-7v12a2 2 0 01-2 2H6a2 2 0 01-2-2V7a2 2 0 012-2h8l4 4z" />
            </svg>
            בקשת דמו חינם
          </a>
          <a 
            href="/product" 
            className="inline-flex items-center justify-center px-8 py-4 border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-slate-900 hover:scale-105 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-slate-900"
          >
            <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            גלו את המוצר
          </a>
        </div>

        {/* Trust Indicators */}
        <div className="mt-12 pt-8 border-t border-slate-700">
          <p className="text-slate-400 text-sm mb-4">בטוח על ידי מאות חברות בינלאומיות</p>
          <div className="flex justify-center items-center gap-8 opacity-60">
            <div className="w-20 h-8 bg-slate-600 rounded flex items-center justify-center text-xs text-slate-300">SOC 2</div>
            <div className="w-20 h-8 bg-slate-600 rounded flex items-center justify-center text-xs text-slate-300">GDPR</div>
            <div className="w-20 h-8 bg-slate-600 rounded flex items-center justify-center text-xs text-slate-300">ISO 27001</div>
          </div>
        </div>
      </div>
    </section>
  );
}
