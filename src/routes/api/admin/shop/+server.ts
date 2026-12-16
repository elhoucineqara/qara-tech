import { json } from '@sveltejs/kit';
import { ADMIN_COOKIE, verifyAdminToken } from '$lib/server/admin-auth';
import { getShopStats } from '$lib/server/site-stats';
import { getShopExtra } from '$lib/server/shop-admin';
import type { RequestHandler } from './$types';

export const GET: RequestHandler = async ({ cookies }) => {
	if (!verifyAdminToken(cookies.get(ADMIN_COOKIE))) return json({ error: 'Unauthorized' }, { status: 401 });
	try {
		const [stats, extra] = await Promise.all([getShopStats(), getShopExtra()]);
		return json({ stats, extra });
	} catch (err) {
		console.error('Admin shop stats failed:', err);
		return json({ error: 'Chargement impossible' }, { status: 500 });
	}
};
