/** @type {import('next').NextConfig} */
const nextConfig = {
  // הוספת תמיכה בעברית ו-RTL
  i18n: {
    locales: ['he', 'en'],
    defaultLocale: 'he',
  },
}

module.exports = nextConfig
