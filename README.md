# 🏗️ Inspector Pro Website

**אתר האינטרנט הרשמי של Inspector Pro** - הפלטפורמה המובילה לסריקת מציאות, המרת 2D ל-3D ותיאום דיגיטלי בתעשיית הבנייה והאדריכלות.

## 🚀 על המוצר

Inspector Pro היא פלטפורמה חדשנית המשלבת טכנולוגיות מתקדמות לסריקת מציאות עם יכולות המרה חכמות ותיאום דיגיטלי מתקדם.

### ✨ תכונות עיקריות

- � **סריקות מציאות** - LiDAR, 360°, רחפן ופוטוגרמטריה
- 🎯 **המרת 2D ל-3D** - המרה אוטומטית מתוכניות למודלי BIM מדויקים
- 🌐 **תיאום דיגיטלי בדפדפן** - Viewer מתקדם עם כלי שיתוף וסימון
- ✅ **אימות As-Built** - השוואה אוטומטית בין ביצוע לתכנון
- � **מעקב שינויים** - זיהוי וניתוח שינויים בזמן אמת
- �🔗 **אינטגרציות BIM** - תמיכה מלאה ב-Revit, IFC, ACC, Navisworks
- 🔒 **אבטחה ברמה ארגונית** - הצפנה, בקרת גישה ותקנות GDPR

## 🗂️ מבנה האתר

### 📄 דפים עיקריים
- `/` - דף הבית עם סקירה כללית של המוצר
- `/about` - על החברה, חזון ומשימה
- `/contact` - יצירת קשר ופרטי התקשרות
- `/demo` - בקשת הדגמה אישית
- `/signup` - הרשמה ובחירת תוכנית

### 🛠️ דפי מוצר מפורטים
- `/product` - סקירת כללית של כל המוצרים
- `/product/reality-scan` - פתרונות סריקת מציאות
- `/product/2d-to-3d` - המרת תוכניות דו-ממדיות למודלי BIM
- `/product/digital-coordination` - תיאום דיגיטלי ושיתוף פרויקטים
- `/product/as-built-verify` - אימות וקבלה של עבודות ביצוע
- `/product/changes-tracking` - מעקב וניהול שינויים
- `/product/integrations` - אינטגרציות עם מערכות BIM
- `/product/security` - אבטחה ופרטיות

## 💻 טכנולוגיות ומבנה טכני

### 🛠️ Stack טכנולוגי
- **Framework**: Next.js 14 עם App Router
- **Language**: TypeScript עם strict mode
- **Styling**: Tailwind CSS 3.4
- **Direction**: תמיכה מלאה ב-RTL (עברית)
- **SEO**: Metadata מובנה, Schema.org markup
- **Performance**: Image optimization, lazy loading
- **Build Tool**: PostCSS לעיבוד CSS

### 🏗️ ארכיטקטורת הרכיבים
```
components/
├── Header.tsx          # ניווט עליון מותאם ל-RTL
├── Hero.tsx           # סקציית פתיחה עם CTA
├── FeatureGrid.tsx    # רשת תכונות ראשיות
├── ProductLayout.tsx  # תבנית אחידה לדפי מוצר
├── Breadcrumbs.tsx    # ניווט מסלול הירארכי
├── FeatureList.tsx    # רשימות תכונות מפורטות
├── HighlightStat.tsx  # סטטיסטיקות מבליטות
├── FAQ.tsx           # שאלות נפוצות מקובצות
└── CTA.tsx           # קריאות לפעולה משותפות
```

### 🌐 תמיכה בעברית ו-RTL
- Layout מותאם לכיוון מימין לשמאל
- Typography מותאמת לטקסט עברי
- Navigation ו-UI elements ממוקמים נכון
- Form validation עם הודעות בעברית

## ⚡ התקנה והפעלה

### 📋 דרישות מערכת
- **Node.js**: גרסה 18.0.0 או גבוהה יותר
- **Package Manager**: npm, yarn או pnpm
- **מערכת הפעלה**: Windows 10/11, macOS, Linux

### 🚀 שלבי התקנה

1. **הכנת הסביבה**
```bash
# עברו לתיקיית הפרויקט
cd "C:\Users\PC\Desktop\אתר אינטרנט InspectorPro v2"
```

2. **התקנת תלויות**
```bash
npm install
# או
yarn install
```

3. **הפעלת שרת הפיתוח**
```bash
npm run dev
# או
yarn dev
```

4. **גישה לאתר**
פתחו בדפדפן: [http://localhost:3000](http://localhost:3000)

### 🔨 פקודות npm זמינות

```bash
npm run dev        # הפעלת שרת פיתוח
npm run build      # בניית גרסת production
npm run start      # הפעלת שרת production
npm run lint       # בדיקת קוד עם ESLint
npm run type-check # בדיקת TypeScript
```
## 📁 מבנה קבצים מפורט

```
inspector-pro-v2/
├── 📁 app/                       # Next.js App Router
│   ├── globals.css              # סגנונות גלובליים + Tailwind
│   ├── layout.tsx               # Layout ראשי עם metadata
│   ├── page.tsx                 # דף הבית
│   ├── 📁 about/                # דף אודות החברה
│   ├── 📁 contact/              # דף יצירת קשר
│   ├── 📁 demo/                 # דף בקשת הדגמה
│   ├── 📁 signup/               # דף הרשמה ותוכניות
│   └── 📁 product/              # דפי מוצר
│       ├── page.tsx            # סקירה כללית של המוצרים
│       ├── 📁 reality-scan/     # סריקות מציאות
│       ├── 📁 2d-to-3d/         # המרת 2D ל-3D
│       ├── 📁 digital-coordination/ # תיאום דיגיטלי
│       ├── 📁 as-built-verify/  # אימות ביצוע
│       ├── 📁 changes-tracking/ # מעקב שינויים
│       ├── 📁 integrations/     # אינטגרציות BIM
│       └── 📁 security/         # אבטחה ופרטיות
├── 📁 components/                # קומפוננטים נתיכים
│   ├── Header.tsx               # Header עם ניווט RTL
│   ├── Hero.tsx                 # סקציית פתיחה
│   ├── FeatureGrid.tsx          # רשת תכונות ראשיות
│   ├── ProductLayout.tsx        # תבנית דפי מוצר
│   ├── Breadcrumbs.tsx          # ניווט מסלול
│   ├── FeatureList.tsx          # רשימות תכונות
│   ├── HighlightStat.tsx        # סטטיסטיקות בולטות
│   ├── FAQ.tsx                  # שאלות נפוצות
│   └── CTA.tsx                  # קריאות לפעולה
├── 📄 package.json               # תלויות ופקודות
├── 📄 next.config.js             # הגדרות Next.js + RTL
├── 📄 tailwind.config.js         # הגדרות Tailwind CSS
├── 📄 tsconfig.json              # הגדרות TypeScript
├── 📄 postcss.config.js          # הגדרות PostCSS
└── 📄 .gitignore                # קבצים להתעלמות
```

## 🔧 פיתוח ותחזוקה

### 📝 הנחיות לפיתוח
- **קודינג סטיל**: העדפה ל-functional components עם hooks
- **TypeScript**: שימוש ב-strict mode לבטיחות טיפוסים
- **Tailwind**: שימוש ב-utility classes עם responsive design
- **RTL**: בדיקת תצוגה נכונה בעברית לכל קומפוננט חדש

### 🚦 בדיקות איכות
```bash
# בדיקת TypeScript
npm run type-check

# בדיקת ESLint
npm run lint

# בניית production לוודא תקינות
npm run build
```

### 🌟 תכונות מרכזיות לפיתוח עתידי
- [ ] מערכת CMS לניהול תוכן
- [ ] אינטגרציה עם Google Analytics
- [ ] אופטימיזציה למנועי חיפוש (SEO)
- [ ] מערכת הרשמה ואימות משתמשים
- [ ] דף ניהול משתמשים וחשבונות
- [ ] אינטגרציה עם מערכות תשלום

## 📞 תמיכה ויצירת קשר

- **פיתוח**: GitHub Copilot Assistant
- **טכנולוגיות**: Next.js 14, TypeScript, Tailwind CSS
- **תמיכה**: לפרטים נוספים צרו קשר דרך דף יצירת הקשר באתר

## 📜 רישיון

הפרויקט פותח עבור Inspector Pro. כל הזכויות שמורות.

---

**📅 עודכן לאחרונה:** ספטמבר 2025  
**🔄 גרסה:** 2.0 - מבנה נקי ומסודר

## עיצוב ו-UX

### צבעים עיקריים
- **ראשי**: Emerald (ירוק) - אמינות ובטיחות
- **משני**: Slate (אפור) - נקי ומקצועי

### רכיבי UI
- כפתורים: `.btn`, `.btn-primary`, `.btn-secondary`
- טיפוגרפיה: Tailwind Typography Classes
- Grid: Responsive עם Tailwind Grid
- Icons: Emoji placeholders (יוחלפו באייקונים אמיתיים)

### נגישות
- RTL Support מלא
- WCAG 2.2 AA ציות
- Keyboard Navigation
- Screen Reader Support

## SEO ו-Performance

### מטא-דאטה
כל דף כולל:
- Title מותאם
- Description
- OpenGraph
- Schema.org JSON-LD

### ביצועים
- Lazy loading לתמונות
- Code splitting אוטומטי (Next.js)
- CSS optimization (Tailwind)
- Web Vitals optimized

## פיתוח נוסף

### משימות בהמשך
- [ ] הוספת תמונות אמיתיות במקום placeholders
- [ ] אינטגרצית Viewer תלת-ממדי (ifc.js/Three.js)
- [ ] טפסי יצירת קשר פעילים
- [ ] בלוג ומערכת CMS
- [ ] אנימציות ומיקרו-אינטראקציות
- [ ] בדיקות אוטומטיות

### קומפוננטים נוספים נדרשים
- ContactForm
- BlogPost
- CaseStudy
- TestimonialSlider
- PricingTable

## תמיכה

לשאלות או בעיות טכניות, צרו קשר עם צוות הפיתוח.

---

**Inspector Pro** - סריקות מציאות, 2D→3D ותיאום דיגיטלי
