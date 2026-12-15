import { json } from '@sveltejs/kit';
import { COLLECTIONS, getCollection } from '$lib/server/db-collections';
import { countryName, isBotUserAgent, requestPlaceAndDevice } from '$lib/server/visitor-meta';
import { SUB_SITES, type SiteKey, type VisitorRecord } from '$lib/server/visitors';
import type { RequestHandler } from './$types';

const ORIGINS: Record<string, SiteKey> = {
	'https://blog.elhoucineqara.com': 'blog',
	'https://learn.elhoucineqara.com': 'learn',
	'https://shop.elhoucineqara.com': 'shop'
};

function cors(origin: string | null): Record<string, string> {
	return {
		'Access-Control-Allow-Origin': origin && origin in ORIGINS ? origin : 'https://blog.elhoucineqara.com',
		'Access-Control-Allow-Methods': 'POST, OPTIONS',
		'Access-Control-Allow-Headers': 'Content-Type',
		'Access-Control-Max-Age': '86400',
		Vary: 'Origin'
	};
}

export const OPTIONS: RequestHandler = ({ request }) =>
	new Response(null, { status: 204, headers: cors(request.headers.get('origin')) });

/**
 * Anonymous page views sent by the blog, the learning site and the shop.
 * The body is parsed as text so that sendBeacon (text/plain, no preflight) works.
 */
export const POST: RequestHandler = async ({ request }) => {
	const headers = cors(request.headers.get('origin'));
	try {
		const ua = request.headers.get('user-agent') ?? '';
		if (isBotUserAgent(ua)) return json({ ok: true }, { headers });

		const b = JSON.parse(await request.text());
		const site = String(b?.site ?? '') as SiteKey;
		const vid = String(b?.vid ?? '');
		const path = String(b?.path ?? '');
		if (!(SUB_SITES as readonly string[]).includes(site)) return json({ ok: false }, { status: 400, headers });
		// The declared site must match the page that sent it (blocks other origins from filling the stats).
		const origin = request.headers.get('origin');
		if (origin && ORIGINS[origin] !== site) return json({ ok: false }, { status: 400, headers });
		if (!/^[0-9a-f-]{20,40}$/i.test(vid) || !/^\/[\w\-./%~]{0,199}$/.test(path)) {
			return json({ ok: false }, { status: 400, headers });
		}
		const referrer = typeof b.referrer === 'string' && /^https?:\/\//.test(b.referrer) ? b.referrer.slice(0, 300) : '';
		const countryCode = (request.headers.get('x-vercel-ip-country') || 'XX').toUpperCase();

		const entry: VisitorRecord = {
			id: crypto.randomUUID(),
			site,
			visitorId: vid,
			path,
			country: countryName(countryCode),
			countryCode,
			...requestPlaceAndDevice(request),
			referrer,
			language: b.lang === 'en' ? 'en' : b.lang === 'fr' ? 'fr' : '',
			createdAt: new Date().toISOString()
		};
		await (await getCollection<VisitorRecord>(COLLECTIONS.VISITS)).insertOne(entry);
		return json({ ok: true }, { headers });
	} catch {
		return json({ ok: false }, { status: 400, headers });
	}
};
