import { json } from '@sveltejs/kit';
import { COLLECTIONS, getCollection } from '$lib/server/db-collections';
import { withStale } from '$lib/server/stale-cache';
import type { RequestHandler } from './$types';

interface PublicPost {
	slug: string;
	title: Record<string, string>;
	excerpt: Record<string, string>;
	author: string;
	date: string;
	tags: string[];
	readTime: number;
	image?: string;
	updatedAt?: Date | string;
}

/**
 * Read-only list of published posts (no content), used by the blog site
 * (blog.elhoucineqara.com) so both sites share the same backend and database.
 */
export const GET: RequestHandler = async () => {
	try {
		const { value: posts, stale } = await withStale('blog:list', async () => {
			const collection = await getCollection<PublicPost>(COLLECTIONS.BLOG_POSTS);
			return collection
				.find({ published: true })
				.sort({ date: -1 })
				.project<PublicPost>({ content: 0, _id: 0 })
				.toArray();
		});

		return json(
			{ posts },
			{
				headers: {
					'cache-control': stale
						? 'public, s-maxage=30'
						: 'public, s-maxage=300, stale-while-revalidate=3600'
				}
			}
		);
	} catch (error) {
		console.error('Public blog list error:', error);
		// 503 and never cached, so that an outage is not stored as an empty blog.
		return json({ posts: [] }, { status: 503, headers: { 'cache-control': 'no-store' } });
	}
};
