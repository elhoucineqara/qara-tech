import { SITE_URL, STATIC_PAGES } from '$lib/config';
import { localPaths } from '$lib/content/local';
import { COLLECTIONS, getCollection } from '$lib/server/db-collections';
import type { RequestHandler } from './$types';

interface SitemapPost {
	slug: string;
	date?: string;
	updatedAt?: Date | string;
}

function escapeXml(value: string): string {
	return value
		.replace(/&/g, '&amp;')
		.replace(/</g, '&lt;')
		.replace(/>/g, '&gt;')
		.replace(/"/g, '&quot;')
		.replace(/'/g, '&apos;');
}

function isoDate(value: Date | string | undefined): string | null {
	if (!value) return null;
	const d = new Date(value);
	return Number.isNaN(d.getTime()) ? null : d.toISOString().slice(0, 10);
}

export const GET: RequestHandler = async () => {
	let posts: SitemapPost[] = [];
	try {
		const collection = await getCollection<SitemapPost>(COLLECTIONS.BLOG_POSTS);
		posts = await collection
			.find({ published: true })
			.project<SitemapPost>({ slug: 1, date: 1, updatedAt: 1, _id: 0 })
			.toArray();
	} catch (error) {
		// The static pages are still worth serving if the database is unavailable.
		console.error('Sitemap: unable to load blog posts', error);
	}

	const urls = [
		...STATIC_PAGES.map(
			(p) =>
				`  <url>\n    <loc>${SITE_URL}${p.path === '/' ? '/' : p.path}</loc>\n    <changefreq>${p.changefreq}</changefreq>\n    <priority>${p.priority.toFixed(1)}</priority>\n  </url>`
		),
		...localPaths().filter((path) => path.split('/').length <= 4).map(
			(path) =>
				`  <url>
    <loc>${SITE_URL}${path}</loc>\n    <changefreq>monthly</changefreq>\n    <priority>${path.split('/').length > 4 ? '0.5' : '0.7'}</priority>\n  </url>`
		),
		...posts
			.filter((post) => post.slug)
			.map((post) => {
				const lastmod = isoDate(post.updatedAt) ?? isoDate(post.date);
				return `  <url>\n    <loc>${SITE_URL}/blog/${escapeXml(encodeURIComponent(post.slug))}</loc>${
					lastmod ? `\n    <lastmod>${lastmod}</lastmod>` : ''
				}\n    <changefreq>monthly</changefreq>\n    <priority>0.7</priority>\n  </url>`;
			})
	];

	const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`;

	return new Response(body, {
		headers: {
			'Content-Type': 'application/xml; charset=utf-8',
			'Cache-Control': 'public, max-age=0, s-maxage=3600'
		}
	});
};
