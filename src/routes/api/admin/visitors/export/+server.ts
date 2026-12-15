import { ADMIN_COOKIE, verifyAdminToken } from '$lib/server/admin-auth';
import { getVisitsForExport, parseSite } from '$lib/server/visitors';
import type { RequestHandler } from './$types';

/** A cell that starts with = + - or @ would be run as a formula by spreadsheets: neutralise it. */
function cell(v: unknown): string {
	let t = String(v ?? '');
	if (/^[=+\-@\t\r]/.test(t)) t = `'${t}`;
	return `"${t.replace(/"/g, '""')}"`;
}

export const GET: RequestHandler = async ({ cookies, url }) => {
	if (!verifyAdminToken(cookies.get(ADMIN_COOKIE))) return new Response('Unauthorized', { status: 401 });
	const n = Number(url.searchParams.get('days'));
	const rows = await getVisitsForExport([7, 30, 90].includes(n) ? n : null, parseSite(url.searchParams.get('site')));
	const head = ['Date', 'Page', 'Pays', 'Ville', 'Appareil', 'Navigateur', 'Système', 'Langue', 'Provenance'];
	const lines = [head.map(cell).join(',')].concat(
		rows.map((r) =>
			[r.createdAt, r.path, r.country, r.city, r.device, r.browser, r.os, r.language, r.referrer].map(cell).join(',')
		)
	);
	return new Response('﻿' + lines.join('\r\n'), {
		headers: {
			'content-type': 'text/csv; charset=utf-8',
			'content-disposition': `attachment; filename="visites-${new Date().toISOString().slice(0, 10)}.csv"`,
			'cache-control': 'no-store'
		}
	});
};
