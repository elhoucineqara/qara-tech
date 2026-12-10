import { SITE_URL, STATIC_PAGES } from '$lib/config';
import { localPaths } from '$lib/content/local';
import type { RequestHandler } from './$types';

function escapeXml(value: string): string {
	return value
		.replace(/&/g, '&amp;')
		.replace(/</g, '&lt;')
		.replace(/>/g, '&gt;')
		.replace(/"/g, '&quot;')
		.replace(/'/g, '&apos;');
}

export const GET: RequestHandler = async () => {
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
	];

	const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`;

	return new Response(body, {
		headers: {
			'Content-Type': 'application/xml; charset=utf-8',
			'Cache-Control': 'public, max-age=0, s-maxage=3600'
		}
	});
};
