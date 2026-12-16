import { json } from '@sveltejs/kit';
import { ADMIN_COOKIE, verifyAdminToken } from '$lib/server/admin-auth';
import { listShopOrders } from '$lib/server/shop-admin';
import type { RequestHandler } from './$types';

export const GET: RequestHandler = async ({ cookies, url }) => {
	if (!verifyAdminToken(cookies.get(ADMIN_COOKIE))) return json({ error: 'Non autorisé' }, { status: 401 });
	try {
		const list = await listShopOrders({
			status: url.searchParams.get('status') ?? undefined,
			q: url.searchParams.get('q') ?? undefined,
			page: Number(url.searchParams.get('page')) || 1
		});
		return json(list);
	} catch (err) {
		console.error('Admin shop orders failed:', err);
		return json({ error: 'Chargement impossible' }, { status: 500 });
	}
};
