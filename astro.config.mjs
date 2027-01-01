// @ts-check
import { appendFile, glob, readFile } from 'node:fs/promises'
import mdx from '@astrojs/mdx'
import sitemap from '@astrojs/sitemap'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'astro/config'

/** @type {import('astro').AstroIntegration} */
const earlyHints = {
  name: 'cloudflare-early-hints',
  hooks: {
    async 'astro:build:done'({ dir }) {
      const rules = []
      for await (const file of glob('**/index.html', { cwd: dir })) {
        const html = await readFile(new URL(file, dir), 'utf8')
        const [head] = html.split('</head>', 1)
        const links = []
        for (const [, rel, href] of head.matchAll(
          /<link rel="(stylesheet|preload)" href="(\/_astro\/[^"]+)"/g
        )) {
          if (rel === 'stylesheet') {
            links.push(`<${href}>; rel=preload; as=style`)
          } else if (href.endsWith('.woff2')) {
            links.push(`<${href}>; rel=preload; as=font; crossorigin`)
          }
        }
        if (links.length) {
          const path = file.replaceAll('\\', '/').replace(/index\.html$/, '')
          rules.push(`/${path}\n  Link: ${links.join(', ')}\n`)
        }
      }
      await appendFile(new URL('_headers', dir), '\n' + rules.sort().join('\n'))
    }
  }
}

export default defineConfig({
  site: 'https://anasalqoyyum.dev',
  integrations: [mdx(), sitemap(), earlyHints],
  markdown: {
    shikiConfig: {
      theme: 'ayu-dark',
      wrap: false
    }
  },
  vite: {
    plugins: [tailwindcss()]
  }
})
