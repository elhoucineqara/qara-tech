import { json } from '@sveltejs/kit';
import { LEARN_TYPES, SHARE_NETWORKS, recordLearnEvent, type LearnEventType } from '$lib/server/learn-stats';
import { requestPlaceAndDevice } from '$lib/server/visitor-meta';
import type { RequestHandler } from './$types';

const ORIGINS = ['https://learn.elhoucineqara.com', 'http://localhost:4173', 'http://localhost:5173'];

function cors(origin: string | null): Record<string, string> {
	const allowed = origin && ORIGINS.includes(origin) ? origin : ORIGINS[0];
	return {
		'Access-Control-Allow-Origin': allowed,
		'Access-Control-Allow-Methods': 'POST, OPTIONS',
		'Access-Control-Allow-Headers': 'Content-Type',
		'Access-Control-Max-Age': '86400',
		Vary: 'Origin'
	};
}

export const OPTIONS: RequestHandler = ({ request }) =>
	new Response(null, { status: 204, headers: cors(request.headers.get('origin')) });

/** Anonymous learning events sent by learn.elhoucineqara.com (views, completed steps, share clicks). */
export const POST: RequestHandler = async ({ request }) => {
	const headers = cors(request.headers.get('origin'));
	try {
		const b = await request.json();
		const vid = String(b?.vid ?? '');
		const type = String(b?.type ?? '') as LearnEventType;
		const course = String(b?.course ?? '');
		if (!/^[0-9a-f-]{20,40}$/i.test(vid) || !LEARN_TYPES.includes(type) || !/^[a-z0-9-]{1,40}$/.test(course)) {
			return json({ ok: false }, { status: 400, headers });
		}
		const step = typeof b.step === 'string' && /^[\w-]{1,80}$/.test(b.step) ? b.step : undefined;
		const network = typeof b.network === 'string' && SHARE_NETWORKS.includes(b.network) ? b.network : undefined;
		if (type === 'share' && !network) return json({ ok: false }, { status: 400, headers });
		await recordLearnEvent({
			vid,
			type,
			course,
			step,
			network,
			lang: b.lang === 'en' ? 'en' : 'fr',
			...requestPlaceAndDevice(request),
			countryCode: (request.headers.get('x-vercel-ip-country') || 'XX').toUpperCase(),
			createdAt: new Date().toISOString()
		});
		return json({ ok: true }, { headers });
	} catch {
		return json({ ok: false }, { status: 400, headers });
	}
};
