import { json } from '@sveltejs/kit';
import { ADMIN_COOKIE, verifyAdminToken } from '$lib/server/admin-auth';
import { COLLECTIONS, getCollection } from '$lib/server/db-collections';
import type { RequestHandler } from './$types';

/** Publishes or unpublishes one article. Nothing is deleted: the article can be published again. */
export const PATCH: RequestHandler = async ({ cookies, params, request }) => {
	if (!verifyAdminToken(cookies.get(ADMIN_COOKIE))) return json({ error: 'Non autorisé' }, { status: 401 });
	if (!/^[a-z0-9-]{1,120}$/.test(params.slug)) return json({ error: 'Adresse invalide' }, { status: 400 });

	const body = await request.json().catch(() => null);
	if (typeof body?.published !== 'boolean') return json({ error: 'Valeur invalide' }, { status: 400 });

	const collection = await getCollection(COLLECTIONS.BLOG_POSTS);
	const result = await collection.updateOne(
		{ slug: params.slug },
		{ $set: { published: body.published, updatedAt: new Date() } }
	);
	if (result.matchedCount === 0) return json({ error: 'Article introuvable' }, { status: 404 });
	return json({ ok: true, published: body.published });
};
