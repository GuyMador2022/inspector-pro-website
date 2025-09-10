"use client";

import React, { useState } from "react";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  const toggleDropdown = (dropdown: string) => {
    setActiveDropdown(activeDropdown === dropdown ? null : dropdown);
  };

  return (
    <header className="bg-white shadow-sm border-b sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-8">
            <a href="/" className="text-2xl font-bold text-emerald-600 hover:text-emerald-700 transition-colors">
              Inspector Pro
            </a>
            
            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-6">
              {/* Products Mega Menu */}
              <div className="relative group">
                <button 
                  className="flex items-center gap-1 text-slate-700 hover:text-emerald-600 transition-colors px-3 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  onMouseEnter={() => setActiveDropdown('products')}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  מוצרים
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                
                {activeDropdown === 'products' && (
                  <div 
                    className="absolute top-full right-0 mt-2 w-80 bg-white rounded-lg shadow-xl border border-slate-200 p-6"
                    onMouseEnter={() => setActiveDropdown('products')}
                    onMouseLeave={() => setActiveDropdown(null)}
                  >
                    <div className="grid gap-4">
                      <a href="/product/reality-scan" className="block p-3 rounded-lg hover:bg-slate-50 transition-colors">
                        <div className="font-semibold text-slate-900">Reality Scan</div>
                        <div className="text-sm text-slate-600">סריקות לייזר LiDAR מדויקות</div>
                      </a>
                      <a href="/product/2d-to-3d" className="block p-3 rounded-lg hover:bg-slate-50 transition-colors">
                        <div className="font-semibold text-slate-900">2D ל-3D</div>
                        <div className="text-sm text-slate-600">המרת תוכניות DWG ל-BIM</div>
                      </a>
                      <a href="/product/digital-coordination" className="block p-3 rounded-lg hover:bg-slate-50 transition-colors">
                        <div className="font-semibold text-slate-900">תיאום דיגיטלי</div>
                        <div className="text-sm text-slate-600">שיתוף פעולה בזמן אמת</div>
                      </a>
                      <a href="/product/as-built-verify" className="block p-3 rounded-lg hover:bg-slate-50 transition-colors">
                        <div className="font-semibold text-slate-900">As-Built Verify</div>
                        <div className="text-sm text-slate-600">Digital Twin לתחזוקה</div>
                      </a>
                    </div>
                  </div>
                )}
              </div>

              <a href="/about" className="text-slate-700 hover:text-emerald-600 transition-colors px-3 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500">
                אודות
              </a>
              <a href="/contact" className="text-slate-700 hover:text-emerald-600 transition-colors px-3 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500">
                צור קשר
              </a>
            </nav>
          </div>

          <div className="flex items-center gap-4">
            {/* Mobile Menu Button */}
            <button 
              className="lg:hidden p-2 text-slate-600 hover:text-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-500 rounded-md"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="תפריט ניווט"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>

            {/* CTA Buttons */}
            <a 
              href="/demo" 
              className="hidden sm:inline-flex items-center px-4 py-2 text-emerald-600 border border-emerald-600 rounded-lg hover:bg-emerald-50 transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2"
            >
              הדגמה
            </a>
            <a 
              href="/signup" 
              className="inline-flex items-center px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 hover:scale-105 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 shadow-lg"
            >
              התחילו עכשיו
            </a>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden mt-4 py-4 border-t border-slate-200">
            <nav className="flex flex-col gap-2">
              <a href="/product" className="block px-3 py-2 text-slate-700 hover:text-emerald-600 hover:bg-slate-50 rounded-md transition-colors">
                מוצרים
              </a>
              <a href="/about" className="block px-3 py-2 text-slate-700 hover:text-emerald-600 hover:bg-slate-50 rounded-md transition-colors">
                אודות
              </a>
              <a href="/contact" className="block px-3 py-2 text-slate-700 hover:text-emerald-600 hover:bg-slate-50 rounded-md transition-colors">
                צור קשר
              </a>
              <a href="/demo" className="block px-3 py-2 mt-2 text-emerald-600 border border-emerald-600 rounded-md hover:bg-emerald-50 transition-colors text-center">
                הדגמה חינם
              </a>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
