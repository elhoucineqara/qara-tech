import { ADMIN_COOKIE, verifyAdminToken } from '$lib/server/admin-auth';
import { csvResponse } from '$lib/server/csv';
import { getVisitsForExport, parseSite } from '$lib/server/visitors';
import type { RequestHandler } from './$types';

export const GET: RequestHandler = async ({ cookies, url }) => {
	if (!verifyAdminToken(cookies.get(ADMIN_COOKIE))) return new Response('Unauthorized', { status: 401 });
	const n = Number(url.searchParams.get('days'));
	const rows = await getVisitsForExport([7, 30, 90].includes(n) ? n : null, parseSite(url.searchParams.get('site')));
	return csvResponse(
		'visites',
		['Date', 'Page', 'Pays', 'Ville', 'Appareil', 'Navigateur', 'Système', 'Langue', 'Provenance'],
		rows.map((r) => [r.createdAt, r.path, r.country, r.city, r.device, r.browser, r.os, r.language, r.referrer])
	);
};
