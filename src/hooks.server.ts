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

	if (shouldTrackVisit(event)) {
		const meta = extractVisitMeta(event);
		recordVisit(meta).catch((error) => {
			console.error('Visitor tracking error:', error);
		});
	}

	// French URLs get lang="fr" in the initial HTML.
	const isFr = event.url.pathname === '/fr' || event.url.pathname.startsWith('/fr/');
	return resolve(event, {
		transformPageChunk: ({ html }) => (isFr ? html.replace('<html lang="en">', '<html lang="fr">') : html)
	});
};
