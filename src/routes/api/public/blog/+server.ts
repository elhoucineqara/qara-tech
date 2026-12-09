import { json } from '@sveltejs/kit';
import { COLLECTIONS, getCollection } from '$lib/server/db-collections';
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
		const collection = await getCollection<PublicPost>(COLLECTIONS.BLOG_POSTS);
		const posts = await collection
			.find({ published: true })
			.sort({ date: -1 })
			.project<PublicPost>({ content: 0, _id: 0 })
			.toArray();

		return json(
			{ posts },
			{ headers: { 'cache-control': 'public, s-maxage=300, stale-while-revalidate=3600' } }
		);
	} catch (error) {
		console.error('Public blog list error:', error);
		return json({ posts: [] }, { status: 500 });
	}
};
