import { json } from '@sveltejs/kit';
import { ADMIN_COOKIE, verifyAdminToken } from '$lib/server/admin-auth';
import { getVisitorStats, parseSite } from '$lib/server/visitors';
import type { RequestHandler } from './$types';

function parseDays(v: string | null): number | null {
	const n = Number(v);
	return [7, 30, 90].includes(n) ? n : null;
}

export const GET: RequestHandler = async ({ cookies, url }) => {
	if (!verifyAdminToken(cookies.get(ADMIN_COOKIE))) {
		return json({ error: 'Unauthorized' }, { status: 401 });
	}

	const stats = await getVisitorStats(parseDays(url.searchParams.get('days')), 50, parseSite(url.searchParams.get('site')));
	return json({ stats });
};
