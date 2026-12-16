import { json } from '@sveltejs/kit';
import { ADMIN_COOKIE, verifyAdminToken } from '$lib/server/admin-auth';
import { listShopCustomers } from '$lib/server/shop-admin';
import type { RequestHandler } from './$types';

export const GET: RequestHandler = async ({ cookies, url }) => {
	if (!verifyAdminToken(cookies.get(ADMIN_COOKIE))) return json({ error: 'Non autorisé' }, { status: 401 });
	try {
		return json(await listShopCustomers(url.searchParams.get('q') ?? ''));
	} catch (err) {
		console.error('Admin shop customers failed:', err);
		return json({ error: 'Chargement impossible' }, { status: 500 });
	}
};
