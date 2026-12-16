import { json } from '@sveltejs/kit';
import { ADMIN_COOKIE, verifyAdminToken } from '$lib/server/admin-auth';
import { ProductSlugTaken, createShopProduct, listShopProducts, parseProduct } from '$lib/server/shop-admin';
import type { RequestHandler } from './$types';

export const GET: RequestHandler = async ({ cookies }) => {
	if (!verifyAdminToken(cookies.get(ADMIN_COOKIE))) return json({ error: 'Non autorisé' }, { status: 401 });
	try {
		return json({ products: await listShopProducts() });
	} catch (err) {
		console.error('Admin shop products failed:', err);
		return json({ error: 'Chargement impossible' }, { status: 500 });
	}
};

export const POST: RequestHandler = async ({ cookies, request }) => {
	if (!verifyAdminToken(cookies.get(ADMIN_COOKIE))) return json({ error: 'Non autorisé' }, { status: 401 });
	const parsed = parseProduct(await request.json().catch(() => null));
	if (!parsed.ok) return json({ error: parsed.error }, { status: 400 });
	try {
		await createShopProduct(parsed.value);
		return json({ ok: true, slug: parsed.value.slug }, { status: 201 });
	} catch (err) {
		if (err instanceof ProductSlugTaken) return json({ error: 'Cette adresse existe déjà : changez-la.' }, { status: 409 });
		console.error('Admin shop product create failed:', err);
		return json({ error: 'Enregistrement impossible' }, { status: 500 });
	}
};
