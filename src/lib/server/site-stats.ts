import { COLLECTIONS, getCollection } from '$lib/server/db-collections';
import { getDb } from '$lib/server/mongodb';

const daysAgo = (n: number) => {
	const d = new Date();
	d.setHours(0, 0, 0, 0);
	d.setDate(d.getDate() - (n - 1));
	return d;
};

/* ------------------------------ blog ------------------------------ */

export interface BlogStats {
	published: number;
	draft: number;
	noImage: number;
	totalWords: number;
	tags: Array<{ tag: string; count: number }>;
	topArticles: Array<{ slug: string; title: string; views: number }>;
	latest: Array<{ slug: string; title: string; date: string; published: boolean }>;
}

export async function getBlogStats(): Promise<BlogStats> {
	const posts = await (await getCollection(COLLECTIONS.BLOG_POSTS))
		.find({}, { projection: { slug: 1, title: 1, date: 1, published: 1, image: 1, tags: 1, 'content.fr': 1, 'content.en': 1 } })
		.sort({ date: -1 })
		.toArray();

	const titleOf = (p: { title?: { fr?: string; en?: string }; slug: string }) => p.title?.fr || p.title?.en || p.slug;
	const published = posts.filter((p) => p.published);
	const tagCount = new Map<string, number>();
	for (const p of published) for (const t of Array.isArray(p.tags) ? p.tags : []) tagCount.set(t, (tagCount.get(t) ?? 0) + 1);

	// Views of the last 30 days per article address, matched with titles.
	const views = await (await getCollection(COLLECTIONS.VISITS))
		.aggregate<{ _id: string; n: number }>([
			{ $match: { site: 'blog', createdAt: { $gte: daysAgo(30).toISOString() } } },
			{ $group: { _id: '$path', n: { $sum: 1 } } },
			{ $sort: { n: -1 } },
			{ $limit: 40 }
		])
		.toArray();
	const bySlug = new Map(published.map((p) => [p.slug as string, p]));
	const topArticles = views
		.map((v) => ({ post: bySlug.get(v._id.replace(/^\//, '')), n: v.n }))
		.filter((x) => x.post)
		.slice(0, 10)
		.map((x) => ({ slug: x.post!.slug as string, title: titleOf(x.post as never), views: x.n }));

	return {
		published: published.length,
		draft: posts.length - published.length,
		noImage: published.filter((p) => !p.image).length,
		totalWords: published.reduce(
			(a, p) => a + String(p.content?.fr ?? p.content?.en ?? '').split(/\s+/).filter(Boolean).length,
			0
		),
		tags: [...tagCount.entries()].map(([tag, count]) => ({ tag, count })).sort((a, b) => b.count - a.count).slice(0, 8),
		topArticles,
		latest: posts.slice(0, 6).map((p) => ({ slug: p.slug, title: titleOf(p as never), date: String(p.date), published: Boolean(p.published) }))
	};
}

/* ------------------------------ shop ------------------------------ */

export interface ShopStats {
	users: { total: number; last7: number; last30: number };
	orders: { total: number; byStatus: Record<string, number>; paypal: number };
	revenue: Array<{ currency: string; total: number; orders: number; average: number }>;
	signupsDaily: Array<{ day: string; n: number }>;
	topServices: Array<{ slug: string; name: string; qty: number; amount: number }>;
	recentOrders: Array<{ number: string; email: string; total: number; currency: string; status: string; createdAt: string }>;
	products: number;
}

// Orders waiting for an online payment, or cancelled, are not revenue.
const PAID = ['en_cours', 'livree'];

export async function getShopStats(): Promise<ShopStats> {
	const db = await getDb();
	const users = db.collection('shop_users');
	const orders = db.collection('shop_orders');
	const since7 = daysAgo(7);
	const since30 = daysAgo(30);

	const [total, last7, last30, signups, byStatus, paypal, revenue, topServices, recent, products] = await Promise.all([
		users.countDocuments({}),
		users.countDocuments({ createdAt: { $gte: since7 } }),
		users.countDocuments({ createdAt: { $gte: since30 } }),
		users
			.aggregate<{ _id: string; n: number }>([
				{ $match: { createdAt: { $gte: since30 } } },
				{ $group: { _id: { $dateToString: { format: '%Y-%m-%d', date: '$createdAt' } }, n: { $sum: 1 } } },
				{ $sort: { _id: 1 } }
			])
			.toArray(),
		orders.aggregate<{ _id: string; n: number }>([{ $group: { _id: '$status', n: { $sum: 1 } } }]).toArray(),
		orders.countDocuments({ 'payment.method': 'paypal', status: { $in: PAID } }),
		orders
			.aggregate<{ _id: string; total: number; orders: number }>([
				{ $match: { status: { $in: PAID } } },
				{ $group: { _id: '$currency', total: { $sum: '$total' }, orders: { $sum: 1 } } }
			])
			.toArray(),
		orders
			.aggregate<{ _id: string; name: string; qty: number; amount: number }>([
				{ $match: { status: { $in: PAID } } },
				{ $unwind: '$items' },
				{
					$group: {
						_id: '$items.slug',
						name: { $first: '$items.name' },
						qty: { $sum: '$items.qty' },
						amount: { $sum: { $multiply: ['$items.price', '$items.qty'] } }
					}
				},
				{ $sort: { qty: -1 } },
				{ $limit: 8 }
			])
			.toArray(),
		orders.find({ status: { $ne: 'en_attente' } }).sort({ createdAt: -1 }).limit(8).toArray(),
		db.collection('shop_products').countDocuments({}).catch(() => 0)
	]);

	const status: Record<string, number> = {};
	for (const s of byStatus) status[s._id] = s.n;

	return {
		users: { total, last7, last30 },
		orders: { total: Object.values(status).reduce((a, b) => a + b, 0), byStatus: status, paypal },
		revenue: revenue.map((r) => ({
			currency: r._id,
			total: Math.round(r.total * 100) / 100,
			orders: r.orders,
			average: r.orders ? Math.round((r.total / r.orders) * 100) / 100 : 0
		})),
		signupsDaily: signups.map((s) => ({ day: s._id, n: s.n })),
		topServices: topServices.map((t) => ({ slug: t._id, name: t.name, qty: t.qty, amount: Math.round(t.amount * 100) / 100 })),
		recentOrders: recent.map((o) => ({
			number: String(o.number),
			email: String(o.email),
			total: Number(o.total),
			currency: String(o.currency),
			status: String(o.status),
			createdAt: new Date(o.createdAt).toISOString()
		})),
		products
	};
}
