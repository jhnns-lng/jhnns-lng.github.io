import { getCollection } from 'astro:content';

/** Alle veröffentlichten Beiträge, neueste zuerst. Im Dev-Modus (`npm run dev`) inkl. Entwürfe. */
export async function getPosts() {
	const posts = await getCollection('blog', ({ data }) => import.meta.env.DEV || !data.draft);
	return posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}
