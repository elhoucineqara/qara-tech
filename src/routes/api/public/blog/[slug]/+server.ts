import { error, json } from '@sveltejs/kit';
import { COLLECTIONS, getCollection } from '$lib/server/db-collections';
import { withStale } from '$lib/server/stale-cache';
import type { RequestHandler } from './$types';

/** Read-only single post (with content) for the blog site. */
export const GET: RequestHandler = async ({ params }) => {
	try {
		const { value: post, stale } = await withStale(`blog:post:${params.slug}`, async () => {
			const collection = await getCollection(COLLECTIONS.BLOG_POSTS);
			return collection.findOne({ slug: params.slug, published: true }, { projection: { _id: 0 } });
		});
		if (!post) error(404, 'Post not found');

		return json(
			{ post },
			{
				headers: {
					'cache-control': stale
						? 'public, s-maxage=30'
						: 'public, s-maxage=300, stale-while-revalidate=3600'
				}
			}
		);
	} catch (err) {
		if (err && typeof err === 'object' && 'status' in err) throw err;
		console.error('Public blog post error:', err);
		error(503, 'Unable to load post');
	}
};
