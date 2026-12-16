import { json } from '@sveltejs/kit';
import { ADMIN_COOKIE, verifyAdminToken } from '$lib/server/admin-auth';
import { deleteShopProduct, getShopProduct, parseProduct, updateShopProduct } from '$lib/server/shop-admin';
import { SLUG_RE } from '$lib/utils/articles';
import type { RequestHandler } from './$types';

const guard = (cookies: Parameters<RequestHandler>[0]['cookies'], slug: string) => {
	if (!verifyAdminToken(cookies.get(ADMIN_COOKIE))) return json({ error: 'Non autorisé' }, { status: 401 });
	if (!SLUG_RE.test(slug) || slug.length > 80) return json({ error: 'Adresse invalide' }, { status: 400 });
	return null;
};

export const GET: RequestHandler = async ({ cookies, params }) => {
	const denied = guard(cookies, params.slug);
	if (denied) return denied;
	const product = await getShopProduct(params.slug);
	return product ? json({ product }) : json({ error: 'Produit introuvable' }, { status: 404 });
};

export const PUT: RequestHandler = async ({ cookies, params, request }) => {
	const denied = guard(cookies, params.slug);
	if (denied) return denied;
	const parsed = parseProduct(await request.json().catch(() => null), params.slug);
	if (!parsed.ok) return json({ error: parsed.error }, { status: 400 });
	try {
		return (await updateShopProduct(params.slug, parsed.value)) ? json({ ok: true }) : json({ error: 'Produit introuvable' }, { status: 404 });
	} catch (err) {
		console.error('Admin shop product update failed:', err);
		return json({ error: 'Enregistrement impossible' }, { status: 500 });
	}
};

/** Deletes a product from the catalogue. Past orders keep their own copy of the name and price. */
export const DELETE: RequestHandler = async ({ cookies, params }) => {
	const denied = guard(cookies, params.slug);
	if (denied) return denied;
	try {
		return (await deleteShopProduct(params.slug)) ? json({ ok: true }) : json({ error: 'Produit introuvable' }, { status: 404 });
	} catch (err) {
		console.error('Admin shop product delete failed:', err);
		return json({ error: 'Suppression impossible' }, { status: 500 });
	}
};
