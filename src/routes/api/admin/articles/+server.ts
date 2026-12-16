import { json } from '@sveltejs/kit';
import { ADMIN_COOKIE, verifyAdminToken } from '$lib/server/admin-auth';
import { SlugTaken, createArticle, getArticlesOverview, listArticles, parseArticle } from '$lib/server/articles';
import type { RequestHandler } from './$types';

/** List of articles with their reads, plus whole-blog figures. */
export const GET: RequestHandler = async ({ cookies }) => {
	if (!verifyAdminToken(cookies.get(ADMIN_COOKIE))) return json({ error: 'Non autorisé' }, { status: 401 });
	try {
		const articles = await listArticles();
		return json({ articles, overview: await getArticlesOverview(articles) });
	} catch (err) {
		console.error('Admin articles list failed:', err);
		return json({ error: 'Chargement impossible' }, { status: 500 });
	}
};

/** Creates an article (draft or published). The address is built from the title unless one is given. */
export const POST: RequestHandler = async ({ cookies, request }) => {
	if (!verifyAdminToken(cookies.get(ADMIN_COOKIE))) return json({ error: 'Non autorisé' }, { status: 401 });
	const parsed = parseArticle(await request.json().catch(() => null));
	if (!parsed.ok) return json({ error: parsed.error }, { status: 400 });
	try {
		await createArticle(parsed.value);
		return json({ ok: true, slug: parsed.value.slug }, { status: 201 });
	} catch (err) {
		if (err instanceof SlugTaken) return json({ error: 'Cette adresse existe déjà : changez-la.' }, { status: 409 });
		console.error('Admin article create failed:', err);
		return json({ error: "Enregistrement impossible" }, { status: 500 });
	}
};
