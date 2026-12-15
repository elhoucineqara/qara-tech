import { COLLECTIONS, getCollection } from '$lib/server/db-collections';
import { getDb } from '$lib/server/mongodb';

export interface DashboardData {
	visits: { today: number; last7: number; unique7: number };
	messages: { unread: number; total: number; latest: Array<{ id: string; name: string; message: string; createdAt: string; read: boolean }> };
	learning: { learners7: number; events7: number };
	articles: { published: number; draft: number };
	emails: { total: number };
	shop: { users: number | null };
}

const daysAgo = (n: number) => {
	const d = new Date();
	d.setHours(0, 0, 0, 0);
	d.setDate(d.getDate() - (n - 1));
	return d.toISOString();
};

async function safe<T>(fallback: T, load: () => Promise<T>): Promise<T> {
	try {
		return await load();
	} catch (error) {
		console.error('Dashboard block failed:', error);
		return fallback;
	}
}

/** Key figures of the whole back office. Each block fails on its own so one slow collection does not blank the page. */
export async function getDashboard(): Promise<DashboardData> {
	const today = daysAgo(1);
	const week = daysAgo(7);

	const [visits, messages, learning, articles, emails, shopUsers] = await Promise.all([
		safe({ today: 0, last7: 0, unique7: 0 }, async () => {
			const col = await getCollection(COLLECTIONS.VISITS);
			const [t, w, u] = await Promise.all([
				col.countDocuments({ createdAt: { $gte: today } }),
				col.countDocuments({ createdAt: { $gte: week } }),
				col.aggregate<{ n: number }>([{ $match: { createdAt: { $gte: week } } }, { $group: { _id: '$visitorId' } }, { $count: 'n' }]).toArray()
			]);
			return { today: t, last7: w, unique7: u[0]?.n ?? 0 };
		}),
		safe({ unread: 0, total: 0, latest: [] as DashboardData['messages']['latest'] }, async () => {
			const col = await getCollection(COLLECTIONS.CONTACT_MESSAGES);
			const [unread, total, latest] = await Promise.all([
				col.countDocuments({ read: false }),
				col.countDocuments({}),
				col.find({}).sort({ createdAt: -1 }).limit(5).toArray()
			]);
			return {
				unread,
				total,
				latest: latest.map((m) => ({
					id: String(m.id),
					name: `${m.firstName ?? ''} ${m.lastName ?? ''}`.trim(),
					message: String(m.message ?? '').slice(0, 120),
					createdAt: String(m.createdAt),
					read: Boolean(m.read)
				}))
			};
		}),
		safe({ learners7: 0, events7: 0 }, async () => {
			const col = await getCollection(COLLECTIONS.LEARN_EVENTS);
			const [events7, ids] = await Promise.all([
				col.countDocuments({ createdAt: { $gte: week } }),
				col.aggregate<{ n: number }>([{ $match: { createdAt: { $gte: week } } }, { $group: { _id: '$vid' } }, { $count: 'n' }]).toArray()
			]);
			return { learners7: ids[0]?.n ?? 0, events7 };
		}),
		safe({ published: 0, draft: 0 }, async () => {
			const col = await getCollection(COLLECTIONS.BLOG_POSTS);
			const [published, total] = await Promise.all([col.countDocuments({ published: true }), col.countDocuments({})]);
			return { published, draft: total - published };
		}),
		safe({ total: 0 }, async () => ({ total: await (await getCollection(COLLECTIONS.SCHEDULED_EMAILS)).countDocuments({}) })),
		safe<number | null>(null, async () => (await getDb()).collection('shop_users').countDocuments({}))
	]);

	return { visits, messages, learning, articles, emails, shop: { users: shopUsers } };
}
