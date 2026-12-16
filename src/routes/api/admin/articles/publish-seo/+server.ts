import { json } from '@sveltejs/kit';
import { ADMIN_COOKIE, verifyAdminToken } from '$lib/server/admin-auth';
import { COLLECTIONS, getCollection } from '$lib/server/db-collections';
// Same source of truth as scripts/seed-seo-articles.js
// @ts-ignore - plain JS module outside src
import { articles } from '../../../../../../scripts/articles/index.js';
import type { RequestHandler } from './$types';

/** Publishes (or updates) the long-form articles. Admin only. Idempotent: same slug = update. */
export const POST: RequestHandler = async ({ cookies }) => {
	if (!verifyAdminToken(cookies.get(ADMIN_COOKIE))) {
		return json({ error: 'Non autorisé' }, { status: 401 });
	}

	try {
		const collection = await getCollection(COLLECTIONS.BLOG_POSTS);
		const published: string[] = [];
		// Articles saved from the admin editor are the owner's own wording: never overwrite them.
		const edited = new Set(
			(await collection.find({ manualEdit: true }, { projection: { slug: 1 } }).toArray()).map((p) => p.slug as string)
		);
		for (const article of articles as any[]) {
			if (edited.has(article.slug)) continue;
			await collection.updateOne(
				{ slug: article.slug },
				{
					$set: {
						...article,
						author: 'El Houcine QARA',
						image: article.image ?? '',
						updatedAt: new Date()
					},
					// Only a new article starts published: an article unpublished from the admin stays unpublished.
					$setOnInsert: { published: true }
				},
				{ upsert: true }
			);
			published.push(article.slug);
		}
		return json({ ok: true, count: published.length, slugs: published });
	} catch (err) {
		console.error('publish-seo failed:', err);
		return json({ error: 'Erreur lors de la publication' }, { status: 500 });
	}
};
