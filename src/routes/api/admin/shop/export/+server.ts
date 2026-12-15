import { ADMIN_COOKIE, verifyAdminToken } from '$lib/server/admin-auth';
import { csvResponse } from '$lib/server/csv';
import { getDb } from '$lib/server/mongodb';
import type { RequestHandler } from './$types';

export const GET: RequestHandler = async ({ cookies }) => {
	if (!verifyAdminToken(cookies.get(ADMIN_COOKIE))) return new Response('Unauthorized', { status: 401 });
	const db = await getDb();
	const orders = await db.collection('shop_orders').find({}).sort({ createdAt: -1 }).limit(5000).toArray();
	return csvResponse(
		'commandes',
		['Numéro', 'Date', 'Client', 'Statut', 'Total', 'Devise', 'Paiement', 'Référence', 'Services'],
		orders.map((o) => [
			o.number,
			new Date(o.createdAt).toISOString(),
			o.email,
			o.status,
			o.total,
			o.currency,
			o.payment?.method ?? '',
			o.payment?.ref ?? '',
			Array.isArray(o.items) ? o.items.map((i: { name: string; qty: number }) => `${i.name} x${i.qty}`).join(' | ') : ''
		])
	);
};
