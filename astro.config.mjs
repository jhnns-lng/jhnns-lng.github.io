// @ts-check

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	// User-Site auf GitHub Pages: Repo muss "jhnns-lng.github.io" heißen, daher kein `base` nötig.
	site: 'https://jhnns-lng.github.io',
	integrations: [mdx(), sitemap({ filter: (page) => !page.endsWith('/404/') })],
	markdown: {
		// Syntax-Highlighting wird beim Build erzeugt (Shiki) – kein JavaScript, keine externen Requests.
		shikiConfig: {
			themes: { light: 'github-light', dark: 'github-dark' },
			wrap: false,
		},
	},
});
