import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
	// Beiträge als Markdown/MDX in `src/content/blog/`.
	// Bilder können direkt neben dem Beitrag liegen, z. B. `hallo-welt/index.md` + `hallo-welt/diagramm.svg`.
	loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			description: z.string(),
			pubDate: z.coerce.date(),
			updatedDate: z.coerce.date().optional(),
			heroImage: z.optional(image()),
			heroImageAlt: z.string().optional(),
			// Entwürfe sind nur lokal (`npm run dev`) sichtbar, nicht auf der veröffentlichten Seite.
			draft: z.boolean().default(false),
		}),
});

export const collections = { blog };

