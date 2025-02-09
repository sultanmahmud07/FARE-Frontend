export default function robots() {
      return {
        rules: {
          userAgent: '*',
          allow: '/',
          disallow: '/private/',
        },
        sitemap: 'https://www.fare.com.bd/sitemap.xml',
      }
    }