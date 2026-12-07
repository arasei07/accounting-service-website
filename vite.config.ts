import { defineConfig } from 'vite'
export default defineConfig(({mode}) => {
 const pages = mode === 'github-pages'
 const base = pages ? '/accounting-service-website/' : '/'
 return {
  base,
  build: {rollupOptions: {input: ['index.html','about/index.html','contact/index.html']}},
  plugins: [{name:'social-image',transformIndexHtml:{order:'pre',handler(html){
   const domain = pages ? 'arasei07.github.io' : process.env.VERCEL_PROJECT_PRODUCTION_URL
   return domain && /^[a-z0-9.-]+$/i.test(domain)
    ? html.replace('property="og:image" content="/images/hero.jpg"', `property="og:image" content="https://${domain}${base}images/hero.jpg"`)
    : html
  }}}],
 }
})
