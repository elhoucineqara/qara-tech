import { extractVisitMeta, shouldTrackVisit } from '$lib/server/visitor-meta';
import { ensureDbCollections } from '$lib/server/db-collections';
import { recordVisit } from '$lib/server/visitors';
import { redirect, type Handle } from '@sveltejs/kit';
import { SITE_URL, BLOG_URL } from '$lib/config';
import { building } from '$app/environment';

// Old hostnames that must permanently redirect to the canonical domain.
const LEGACY_HOSTS = new Set(['qaratech.vercel.app', 'www.elhoucineqara.com']);

let dbReady = false;

export const handle: Handle = async ({ event, resolve }) => {
	if (LEGACY_HOSTS.has(event.url.hostname)) {
		redirect(301, `${SITE_URL}${event.url.pathname}${event.url.search}`);
	}

	// The blog moved to its own site: permanent redirects keep old links and rankings.
	const { pathname } = event.url;
	if (pathname === '/blog' || pathname === '/blog/') redirect(301, `${BLOG_URL}/`);
	if (pathname.startsWith('/blog/')) redirect(301, `${BLOG_URL}/${pathname.slice(6).replace(/\/+$/, '')}`);

	// Prerendering (robots.txt, llms.txt) runs at build time: no database, no tracking.
	if (building) return resolve(event);

	if (!dbReady) {
		dbReady = true;
		ensureDbCollections().catch((error) => {
			console.error('MongoDB init error:', error);
			dbReady = false;
		});
	}

	// Meta (and the visitor cookie) are prepared before resolving; the visit is stored only
	// if the page really exists, so scanners probing /graphql, /swagger-ui... do not pollute the stats.
	const meta = shouldTrackVisit(event) ? extractVisitMeta(event) : null;

	// French URLs get lang="fr" in the initial HTML.
	const isFr = event.url.pathname === '/fr' || event.url.pathname.startsWith('/fr/');
	const response = await resolve(event, {
		transformPageChunk: ({ html }) => (isFr ? html.replace('<html lang="en">', '<html lang="fr">') : html)
	});

	if (meta && response.status < 400) {
		recordVisit(meta).catch((error) => {
			console.error('Visitor tracking error:', error);
		});
	}
	return response;
};
