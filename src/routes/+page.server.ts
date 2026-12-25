import { COLLECTIONS, getCollection } from '$lib/server/db-collections';
import { withStale } from '$lib/server/stale-cache';
import type { PageServerLoad } from './$types';

interface LatestPost {
	slug: string;
	title: Record<string, string>;
	excerpt: Record<string, string>;
	date: string;
	readTime: number;
	image: string;
}

const LIMIT = 6;
const MAX_WAIT_MS = 2500;

/** Latest published articles, shown on the home page so the content is visible on the main domain. */
async function loadLatest(): Promise<LatestPost[]> {
	const { value } = await withStale('home:latest-posts', async () => {
		const collection = await getCollection<Record<string, unknown>>(COLLECTIONS.BLOG_POSTS);
		const rows = await collection
			.find({ published: true })
			.sort({ date: -1 })
			.limit(LIMIT)
			.project({ content: 0, _id: 0 })
			.toArray();
		return rows.map((r) => ({
			slug: String(r.slug),
			title: (r.title as Record<string, string>) ?? {},
			excerpt: (r.excerpt as Record<string, string>) ?? {},
			date: new Date(r.date as string | Date).toISOString(),
			readTime: Number(r.readTime) || 5,
			image: typeof r.image === 'string' ? r.image : ''
		}));
	});
	return value;
}

export const load: PageServerLoad = async ({ setHeaders }) => {
	setHeaders({ 'cache-control': 'public, s-maxage=300, stale-while-revalidate=3600' });
	try {
		// Never let a slow database delay the home page: show the page without the articles instead.
		const posts = await Promise.race<LatestPost[]>([
			loadLatest(),
			new Promise<LatestPost[]>((resolve) => setTimeout(() => resolve([]), MAX_WAIT_MS))
		]);
		return { posts };
	} catch (error) {
		console.error('Home latest articles error:', error);
		return { posts: [] as LatestPost[] };
	}
};
