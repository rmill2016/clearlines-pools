import { defineConfig } from 'astro/config'

import react from '@astrojs/react'

import netlify from '@astrojs/netlify';

import sitemap from '@astrojs/sitemap';
import mdx from '@astrojs/mdx';

const tina = ({ directiveName = 'tina' } = {}) => ({
    name: 'tina-cms',
    hooks: {
        'astro:config:setup': ({ addClientDirective, opts }) => {
            addClientDirective({
                name: directiveName,
                entrypoint: './client-directives/tina.mjs',
            })
        },
    },
})

// https://astro.build/config
export default defineConfig({
  integrations: [react(), tina(), sitemap(), mdx()],

  image: {
      domains: ['tina.io'],
      remotePatterns: [{ protocol: 'https' }],
    },

  adapter: netlify(),
})