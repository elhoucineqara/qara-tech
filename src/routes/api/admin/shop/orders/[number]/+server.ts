import { json } from '@sveltejs/kit';
import { ADMIN_COOKIE, verifyAdminToken } from '$lib/server/admin-auth';
import { setShopOrderStatus } from '$lib/server/shop-admin';
import type { RequestHandler } from './$types';

/** Moves an order between "en cours", "livrée" and "annulée". */
export const PATCH: RequestHandler = async ({ cookies, params, request }) => {
	if (!verifyAdminToken(cookies.get(ADMIN_COOKIE))) return json({ error: 'Non autorisé' }, { status: 401 });
	if (!/^[A-Z0-9]{3,20}$/i.test(params.number)) return json({ error: 'Numéro invalide' }, { status: 400 });
	const body = await request.json().catch(() => null);
	if (!['en_cours', 'livree', 'annulee'].includes(body?.status)) return json({ error: 'Statut inconnu' }, { status: 400 });
	try {
		const ok = await setShopOrderStatus(params.number, body.status);
		return ok ? json({ ok: true, status: body.status }) : json({ error: 'Commande introuvable ou en attente de paiement' }, { status: 404 });
	} catch (err) {
		console.error('Admin shop order status failed:', err);
		return json({ error: 'Modification impossible' }, { status: 500 });
	}
};
