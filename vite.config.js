import { metadata, pages } from "./src/seo.js"
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), pageHeads()],
})

// Give public routes their own HTML head on direct visits to static hosting.
function pageHeads() {
  return {
    name: "launchly-page-heads",
    enforce: "post",
    generateBundle(_, bundle) {
      const html = bundle["index.html"].source
      for (const path of Object.keys(pages).filter(path => path !== "/")) {
        const meta = metadata(path)
        const source = html
          .replace(/<title>.*?<\/title>/, `<title>${meta.title}</title>`)
          .replace(/name="description" content="[^"]*"/, `name="description" content="${meta.description}"`)
          .replace(/rel="canonical" href="[^"]*"/, `rel="canonical" href="${meta.canonical}"`)
        this.emitFile({ type: "asset", fileName: path.slice(1) + "/index.html", source })
      }
    },
  }
}
