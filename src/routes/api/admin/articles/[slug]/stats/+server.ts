import { json } from '@sveltejs/kit';
import { ADMIN_COOKIE, verifyAdminToken } from '$lib/server/admin-auth';
import { SLUG_RE, getArticleStats } from '$lib/server/articles';
import type { RequestHandler } from './$types';

/** Reads, readers, countries, devices and sources of one article. */
export const GET: RequestHandler = async ({ cookies, params }) => {
	if (!verifyAdminToken(cookies.get(ADMIN_COOKIE))) return json({ error: 'Non autorisé' }, { status: 401 });
	if (!SLUG_RE.test(params.slug) || params.slug.length > 120) return json({ error: 'Adresse invalide' }, { status: 400 });
	try {
		return json({ stats: await getArticleStats(params.slug) });
	} catch (err) {
		console.error('Admin article stats failed:', err);
		return json({ error: 'Chargement impossible' }, { status: 500 });
	}
};
