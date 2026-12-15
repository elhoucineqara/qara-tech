import type { RequestEvent } from '@sveltejs/kit';

export interface VisitMeta {
	visitorId: string;
	path: string;
	country: string;
	countryCode: string;
	city: string;
	region: string;
	browser: string;
	os: string;
	device: 'mobile' | 'tablet' | 'desktop';
	referrer: string;
	language: string;
}

const VISITOR_COOKIE = 'qara_vid';
const COUNTRY_NAMES = new Intl.DisplayNames(['fr'], { type: 'region' });

export function countryName(code: string): string {
	if (!code || code === 'XX') return 'Inconnu';
	try {
		return COUNTRY_NAMES.of(code.toUpperCase()) ?? code;
	} catch {
		return code;
	}
}

export function parseUserAgent(ua: string): Pick<VisitMeta, 'browser' | 'os' | 'device'> {
	const device = /iPad|Tablet/i.test(ua)
		? 'tablet'
		: /Mobile|Android|iPhone/i.test(ua)
			? 'mobile'
			: 'desktop';

	let browser = 'Autre';
	if (/Edg\//i.test(ua)) browser = 'Edge';
	else if (/Chrome\//i.test(ua) && !/Edg\//i.test(ua)) browser = 'Chrome';
	else if (/Firefox\//i.test(ua)) browser = 'Firefox';
	else if (/Safari\//i.test(ua) && !/Chrome\//i.test(ua)) browser = 'Safari';

	let os = 'Autre';
	if (/Windows/i.test(ua)) os = 'Windows';
	else if (/Mac OS X/i.test(ua)) os = 'macOS';
	else if (/Android/i.test(ua)) os = 'Android';
	else if (/iPhone|iPad/i.test(ua)) os = 'iOS';
	else if (/Linux/i.test(ua)) os = 'Linux';

	return { browser, os, device };
}

function getCountryCode(request: Request): string {
	return (
		request.headers.get('x-vercel-ip-country') ||
		request.headers.get('cf-ipcountry') ||
		'XX'
	).toUpperCase();
}

export function getOrCreateVisitorId(event: RequestEvent): string {
	const existing = event.cookies.get(VISITOR_COOKIE);
	if (existing) return existing;

	const id = crypto.randomUUID();
	event.cookies.set(VISITOR_COOKIE, id, {
		path: '/',
		httpOnly: true,
		sameSite: 'lax',
		maxAge: 60 * 60 * 24 * 365,
		secure: process.env.NODE_ENV === 'production'
	});
	return id;
}

/** Vercel sends geo headers URL-encoded (Los%20Angeles). */
function decodeHeader(value: string | null): string {
	if (!value) return '';
	try {
		return decodeURIComponent(value);
	} catch {
		return value;
	}
}

export function extractVisitMeta(event: RequestEvent): VisitMeta {
	const { request, url } = event;
	const ua = request.headers.get('user-agent') ?? '';
	const countryCode = getCountryCode(request);
	const { browser, os, device } = parseUserAgent(ua);

	return {
		visitorId: getOrCreateVisitorId(event),
		path: url.pathname,
		countryCode,
		country: countryName(countryCode),
		city: decodeHeader(request.headers.get('x-vercel-ip-city')),
		region: request.headers.get('x-vercel-ip-country-region') ?? '',
		browser,
		os,
		device,
		referrer: request.headers.get('referer') ?? '',
		language: request.headers.get('accept-language')?.split(',')[0]?.trim() ?? ''
	};
}

const BOT_UA = /bot|crawl|spider|slurp|facebookexternalhit|curl|wget|python-requests|python-urllib|go-http-client|java\/|okhttp|libwww|scrapy|httpclient|headless|axios|node-fetch/i;

/** True for crawlers and scripts: they must not count as visitors. */
export function isBotUserAgent(ua: string): boolean {
	return !ua.trim() || BOT_UA.test(ua);
}

export function shouldTrackVisit(event: RequestEvent): boolean {
	if (event.request.method !== 'GET') return false;

	const path = event.url.pathname;
	if (
		!path ||
		path.startsWith('/api/') ||
		path.startsWith('/admin') ||
		path.startsWith('/_app') ||
		path.includes('.')
	) {
		return false;
	}

	const purpose = event.request.headers.get('purpose') ?? event.request.headers.get('sec-purpose') ?? '';
	if (/prefetch|preview/i.test(purpose)) return false;

	const ua = event.request.headers.get('user-agent') ?? '';
	if (!ua.trim() || /bot|crawl|spider|slurp|facebookexternalhit|curl|wget|python-requests|python-urllib|go-http-client|java\/|okhttp|libwww|scrapy|httpclient|headless|axios|node-fetch/i.test(ua)) return false;

	return true;
}

/** Place and device details of a request, for events sent from another site (the learning site). */
export function requestPlaceAndDevice(request: Request): {
	city: string;
	region: string;
	browser: string;
	os: string;
	device: VisitMeta['device'];
} {
	const { browser, os, device } = parseUserAgent(request.headers.get('user-agent') ?? '');
	return {
		city: decodeHeader(request.headers.get('x-vercel-ip-city')),
		region: request.headers.get('x-vercel-ip-country-region') ?? '',
		browser,
		os,
		device
	};
}
