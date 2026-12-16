import { json } from '@sveltejs/kit';
import { ADMIN_COOKIE, verifyAdminToken } from '$lib/server/admin-auth';
import { SLUG_RE, deleteArticle, getArticle, parseArticle, updateArticle } from '$lib/server/articles';
import { COLLECTIONS, getCollection } from '$lib/server/db-collections';
import type { RequestHandler } from './$types';

const guard = (cookies: Parameters<RequestHandler>[0]['cookies'], slug: string) => {
	if (!verifyAdminToken(cookies.get(ADMIN_COOKIE))) return json({ error: 'Non autorisé' }, { status: 401 });
	if (!SLUG_RE.test(slug) || slug.length > 120) return json({ error: 'Adresse invalide' }, { status: 400 });
	return null;
};

/** One article with its full text, for the editor. */
export const GET: RequestHandler = async ({ cookies, params }) => {
	const denied = guard(cookies, params.slug);
	if (denied) return denied;
	const article = await getArticle(params.slug);
	if (!article) return json({ error: 'Article introuvable' }, { status: 404 });
	return json({ article });
};

/** Replaces the fields of an article. The address stays the same. */
export const PUT: RequestHandler = async ({ cookies, params, request }) => {
	const denied = guard(cookies, params.slug);
	if (denied) return denied;
	const parsed = parseArticle(await request.json().catch(() => null), params.slug);
	if (!parsed.ok) return json({ error: parsed.error }, { status: 400 });
	try {
		if (!(await updateArticle(params.slug, parsed.value))) return json({ error: 'Article introuvable' }, { status: 404 });
		return json({ ok: true });
	} catch (err) {
		console.error('Admin article update failed:', err);
		return json({ error: 'Enregistrement impossible' }, { status: 500 });
	}
};

/** Publishes or unpublishes one article. Nothing is deleted: the article can be published again. */
export const PATCH: RequestHandler = async ({ cookies, params, request }) => {
	const denied = guard(cookies, params.slug);
	if (denied) return denied;

	const body = await request.json().catch(() => null);
	if (typeof body?.published !== 'boolean') return json({ error: 'Valeur invalide' }, { status: 400 });

	const collection = await getCollection(COLLECTIONS.BLOG_POSTS);
	const result = await collection.updateOne({ slug: params.slug }, { $set: { published: body.published, updatedAt: new Date() } });
	if (result.matchedCount === 0) return json({ error: 'Article introuvable' }, { status: 404 });
	return json({ ok: true, published: body.published });
};

/** Deletes an article for good. The visits already recorded for it are kept. */
export const DELETE: RequestHandler = async ({ cookies, params }) => {
	const denied = guard(cookies, params.slug);
	if (denied) return denied;
	try {
		if (!(await deleteArticle(params.slug))) return json({ error: 'Article introuvable' }, { status: 404 });
		return json({ ok: true });
	} catch (err) {
		console.error('Admin article delete failed:', err);
		return json({ error: 'Suppression impossible' }, { status: 500 });
	}
};
