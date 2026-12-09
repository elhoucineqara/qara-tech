import { error, json } from '@sveltejs/kit';
import { COLLECTIONS, getCollection } from '$lib/server/db-collections';
import type { RequestHandler } from './$types';

/** Read-only single post (with content) for the blog site. */
export const GET: RequestHandler = async ({ params }) => {
	try {
		const collection = await getCollection(COLLECTIONS.BLOG_POSTS);
		const post = await collection.findOne({ slug: params.slug, published: true }, { projection: { _id: 0 } });
		if (!post) error(404, 'Post not found');

		return json(
			{ post },
			{ headers: { 'cache-control': 'public, s-maxage=300, stale-while-revalidate=3600' } }
		);
	} catch (err) {
		if (err && typeof err === 'object' && 'status' in err) throw err;
		console.error('Public blog post error:', err);
		error(500, 'Unable to load post');
	}
};
