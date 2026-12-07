import { defineConfig } from 'vite'
export default defineConfig(({mode}) => {
 const pages = mode === 'github-pages'
 const base = pages ? '/accounting-service-website/' : '/'
 return {
  base,
  build: {rollupOptions: {input: ['index.html','about/index.html','contact/index.html']}},
  plugins: [{name:'social-image',transformIndexHtml:{order:'pre',handler(html){
   return pages ? html.replace('property="og:image" content="/images/hero.jpg"', 'property="og:image" content="https://arasei07.github.io'+base+'images/hero.jpg"') : html
  }}}],
 }
})
