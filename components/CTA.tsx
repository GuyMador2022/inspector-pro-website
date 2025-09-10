import React from "react";

export default function CTA() {
  return (
    <section className="py-16 bg-gradient-to-r from-emerald-600 to-emerald-700 text-white text-center">
      <div className="max-w-4xl mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">מוכנים להתחיל?</h2>
        <p className="text-lg md:text-xl mb-8 text-emerald-100">
          הצטרפו לאלפי מהנדסים וקבלנים שכבר משתמשים ב-Inspector Pro לשיפור הפרויקטים שלהם
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a 
            href="/demo" 
            className="inline-flex items-center justify-center px-8 py-4 bg-white text-emerald-600 font-semibold rounded-lg hover:bg-emerald-50 hover:scale-105 transition-all duration-200 shadow-lg focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-emerald-600"
          >
            <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h1m4 0h1m-6 4h1m4 0h1m2-7v12a2 2 0 01-2 2H6a2 2 0 01-2-2V7a2 2 0 012-2h8l4 4z" />
            </svg>
            בקשת דמו חינם
          </a>
          <a 
            href="/contact" 
            className="inline-flex items-center justify-center px-8 py-4 border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-emerald-600 hover:scale-105 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-emerald-600"
          >
            <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
            צרו איתנו קשר
          </a>
        </div>
      </div>
    </section>
  );
}
