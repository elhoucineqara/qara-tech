import { COLLECTIONS, getCollection } from '$lib/server/db-collections';
import { getDb } from '$lib/server/mongodb';
import { SLUG_RE, slugify } from '$lib/utils/articles';

/* Management of the shop (shop.elhoucineqara.com) from the main admin.
   Same collections as the shop itself: shop_products, shop_orders, shop_users. */

export const ORDER_STATUSES = ['en_attente', 'en_cours', 'livree', 'annulee'] as const;
export type OrderStatus = (typeof ORDER_STATUSES)[number];
/** Orders waiting for an online payment, or cancelled, are not revenue. */
export const PAID: OrderStatus[] = ['en_cours', 'livree'];

export interface ShopProduct {
	slug: string;
	name: string;
	category: string;
	price: number;
	description: string;
	details?: string;
	image?: string;
	images?: string[];
	digital?: boolean;
	inStock?: boolean;
	isNew?: boolean;
}

const dayStart = (n: number) => {
	const d = new Date();
	d.setHours(0, 0, 0, 0);
	d.setDate(d.getDate() - (n - 1));
	return d;
};
const round2 = (n: number) => Math.round(n * 100) / 100;

/* ------------------------------ products ------------------------------ */

const lines = (v: unknown): string[] =>
	(Array.isArray(v) ? v : String(v ?? '').split('\n')).map((s) => String(s).trim()).filter(Boolean);

/** Checks and cleans a product from the admin form. Error messages are in French. */
export function parseProduct(body: unknown, forcedSlug?: string): { ok: true; value: ShopProduct } | { ok: false; error: string } {
	// eslint-disable-next-line @typescript-eslint/no-explicit-any
	const b = (body ?? {}) as Record<string, any>;
	const name = String(b.name ?? '').trim().slice(0, 120);
	if (name.length < 2) return { ok: false, error: 'Le nom est obligatoire.' };
	const price = Math.round(Number(b.price));
	if (!Number.isFinite(price) || price <= 0 || price > 10_000_000) return { ok: false, error: 'Le prix doit être un nombre supérieur à 0.' };

	const slug = forcedSlug ?? (String(b.slug ?? '').trim() || slugify(name));
	if (!SLUG_RE.test(slug) || slug.length > 80) return { ok: false, error: "L'adresse ne peut contenir que des minuscules, des chiffres et des tirets." };

	const images = lines(b.images).filter((u) => /^https:\/\//.test(u) || u.startsWith('/')).slice(0, 10);
	const details = String(b.details ?? '').trim().slice(0, 20_000);
	return {
		ok: true,
		value: {
			slug,
			name,
			category: String(b.category ?? '').trim().slice(0, 60) || 'Services',
			price,
			description: String(b.description ?? '').trim().slice(0, 400),
			...(details ? { details } : {}),
			...(images[0] ? { image: images[0] } : {}),
			...(images.length > 1 ? { images } : {}),
			digital: b.digital === true,
			inStock: b.inStock !== false,
			isNew: b.isNew === true
		}
	};
}

const products = async () => (await getDb()).collection<ShopProduct & { createdAt?: Date }>('shop_products');

export class ProductSlugTaken extends Error {}

export async function createShopProduct(p: ShopProduct): Promise<void> {
	const c = await products();
	if (await c.findOne({ slug: p.slug }, { projection: { _id: 1 } })) throw new ProductSlugTaken();
	await c.insertOne({ ...p, createdAt: new Date() });
}

/** The address (slug) never changes: orders and shared links refer to it. */
export async function updateShopProduct(slug: string, p: ShopProduct): Promise<boolean> {
	const { slug: _slug, ...fields } = p;
	const unset: Record<string, ''> = {};
	for (const k of ['details', 'image', 'images'] as const) if (fields[k] === undefined) unset[k] = '';
	const r = await (await products()).updateOne({ slug }, { $set: fields, ...(Object.keys(unset).length ? { $unset: unset } : {}) });
	return r.matchedCount > 0;
}

export async function deleteShopProduct(slug: string): Promise<boolean> {
	return (await (await products()).deleteOne({ slug })).deletedCount > 0;
}

export async function getShopProduct(slug: string): Promise<ShopProduct | null> {
	const d = await (await products()).findOne({ slug }, { projection: { _id: 0, createdAt: 0 } });
	return (d as ShopProduct | null) ?? null;
}

export interface ProductRow {
	slug: string;
	name: string;
	category: string;
	price: number | null;
	image: string;
	inStock: boolean;
	digital: boolean;
	isNew: boolean;
	/** db: editable here. code: written in the shop's code, seen through its orders only. */
	source: 'db' | 'code';
	orders: number;
	units: number;
	revenue: Array<{ currency: string; amount: number }>;
	lastSold: string;
	views: number;
	views30: number;
	/** Paid orders over product-page visitors, 30 days, in percent. */
	conversion: number | null;
}

/** Every product with its sales and page views. Products only known through orders are marked "code". */
export async function listShopProducts(): Promise<ProductRow[]> {
	const db = await getDb();
	const saved = await (await products()).find({}, { projection: { _id: 0, createdAt: 0 } }).toArray();

	const sold = await db
		.collection('shop_orders')
		.aggregate<{ _id: string; name: string; orders: number; units: number; amount: number; currency: string; last: Date }>([
			{ $match: { status: { $in: PAID } } },
			{ $unwind: '$items' },
			{
				$group: {
					_id: { slug: '$items.slug', currency: '$currency' },
					name: { $first: '$items.name' },
					orders: { $sum: 1 },
					units: { $sum: '$items.qty' },
					amount: { $sum: { $multiply: ['$items.price', '$items.qty'] } },
					last: { $max: '$createdAt' }
				}
			},
			{ $project: { _id: '$_id.slug', currency: '$_id.currency', name: 1, orders: 1, units: 1, amount: 1, last: 1 } }
		])
		.toArray();

	const visits = await getCollection(COLLECTIONS.VISITS);
	const since30 = dayStart(30).toISOString();
	const views = await visits
		.aggregate<{ _id: string; views: number; views30: number; readers: string[] }>([
			{ $match: { site: 'shop', path: { $regex: '^/produit/' } } },
			{
				$group: {
					_id: '$path',
					views: { $sum: 1 },
					views30: { $sum: { $cond: [{ $gte: ['$createdAt', since30] }, 1, 0] } },
					readers: { $addToSet: { $cond: [{ $gte: ['$createdAt', since30] }, '$visitorId', '$$REMOVE'] } }
				}
			}
		])
		.toArray();
	const viewsBy = new Map<string, { views: number; views30: number; readers: Set<string> }>();
	for (const v of views) {
		const slug = String(v._id).replace(/^\/produit\//, '').replace(/\/$/, '');
		const cur = viewsBy.get(slug) ?? { views: 0, views30: 0, readers: new Set<string>() };
		cur.views += v.views;
		cur.views30 += v.views30;
		for (const r of v.readers) if (r) cur.readers.add(r);
		viewsBy.set(slug, cur);
	}

	const since30d = dayStart(30);
	const orders30 = await db
		.collection('shop_orders')
		.aggregate<{ _id: string; n: number }>([
			{ $match: { status: { $in: PAID }, createdAt: { $gte: since30d } } },
			{ $unwind: '$items' },
			{ $group: { _id: '$items.slug', n: { $sum: 1 } } }
		])
		.toArray();
	const orders30By = new Map(orders30.map((o) => [String(o._id), o.n]));

	const salesBy = new Map<string, { name: string; orders: number; units: number; revenue: Map<string, number>; last: Date }>();
	for (const s of sold) {
		const cur = salesBy.get(s._id) ?? { name: s.name, orders: 0, units: 0, revenue: new Map(), last: s.last };
		cur.orders += s.orders;
		cur.units += s.units;
		cur.revenue.set(s.currency, (cur.revenue.get(s.currency) ?? 0) + s.amount);
		if (s.last > cur.last) cur.last = s.last;
		salesBy.set(s._id, cur);
	}

	const row = (base: Pick<ProductRow, 'slug' | 'name' | 'category' | 'price' | 'image' | 'inStock' | 'digital' | 'isNew' | 'source'>): ProductRow => {
		const s = salesBy.get(base.slug);
		const v = viewsBy.get(base.slug);
		const readers = v?.readers.size ?? 0;
		return {
			...base,
			orders: s?.orders ?? 0,
			units: s?.units ?? 0,
			revenue: s ? [...s.revenue.entries()].map(([currency, amount]) => ({ currency, amount: round2(amount) })) : [],
			lastSold: s ? new Date(s.last).toISOString() : '',
			views: v?.views ?? 0,
			views30: v?.views30 ?? 0,
			conversion: readers > 0 ? Math.round(((orders30By.get(base.slug) ?? 0) / readers) * 1000) / 10 : null
		};
	};

	const rows = saved.map((p) =>
		row({ slug: p.slug, name: p.name, category: p.category, price: p.price, image: p.image ?? '', inStock: p.inStock !== false, digital: Boolean(p.digital), isNew: Boolean(p.isNew), source: 'db' })
	);
	const known = new Set(rows.map((r) => r.slug));
	for (const [slug, s] of salesBy) {
		if (known.has(slug)) continue;
		rows.push(row({ slug, name: s.name, category: '', price: null, image: '', inStock: true, digital: false, isNew: false, source: 'code' }));
	}
	return rows.sort((a, b) => b.units - a.units || a.name.localeCompare(b.name, 'fr'));
}

/* ------------------------------ orders ------------------------------ */

export interface OrderRow {
	number: string;
	email: string;
	status: OrderStatus;
	total: number;
	currency: string;
	createdAt: string;
	items: Array<{ slug: string; name: string; price: number; qty: number }>;
	customer?: { name: string; phone: string; city: string; notes: string };
	payment?: { method: string; ref: string; paidAt: string };
}

export interface OrderList {
	rows: OrderRow[];
	total: number;
	page: number;
	pages: number;
	counts: Record<string, number>;
}

const escapeRe = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

export async function listShopOrders(opts: { status?: string; q?: string; page?: number; pageSize?: number }): Promise<OrderList> {
	const col = (await getDb()).collection('shop_orders');
	const pageSize = Math.min(Math.max(opts.pageSize ?? 25, 5), 100);
	const filter: Record<string, unknown> = {};
	if (opts.status && (ORDER_STATUSES as readonly string[]).includes(opts.status)) filter.status = opts.status;
	const q = (opts.q ?? '').trim().slice(0, 80);
	if (q) {
		const re = new RegExp(escapeRe(q), 'i');
		filter.$or = [{ number: re }, { email: re }, { 'customer.name': re }, { 'items.name': re }];
	}

	const [total, countsAgg] = await Promise.all([
		col.countDocuments(filter),
		col.aggregate<{ _id: string; n: number }>([{ $group: { _id: '$status', n: { $sum: 1 } } }]).toArray()
	]);
	const pages = Math.max(1, Math.ceil(total / pageSize));
	const page = Math.min(Math.max(opts.page ?? 1, 1), pages);
	const docs = await col
		.find(filter)
		.sort({ createdAt: -1 })
		.skip((page - 1) * pageSize)
		.limit(pageSize)
		.toArray();

	const counts: Record<string, number> = {};
	for (const c of countsAgg) counts[String(c._id)] = c.n;

	return { rows: docs.map(toOrderRow), total, page, pages, counts };
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function toOrderRow(o: any): OrderRow {
	return {
		number: String(o.number),
		email: String(o.email),
		status: o.status,
		total: Number(o.total),
		currency: String(o.currency),
		createdAt: new Date(o.createdAt).toISOString(),
		items: Array.isArray(o.items) ? o.items.map((i: { slug: string; name: string; price: number; qty: number }) => ({ slug: i.slug, name: i.name, price: Number(i.price), qty: Number(i.qty) })) : [],
		customer: o.customer ? { name: o.customer.name ?? '', phone: o.customer.phone ?? '', city: o.customer.city ?? '', notes: o.customer.notes ?? '' } : undefined,
		payment: o.payment ? { method: String(o.payment.method), ref: String(o.payment.ref ?? ''), paidAt: o.payment.paidAt ? new Date(o.payment.paidAt).toISOString() : '' } : undefined
	};
}

/** Same rule as the shop: an order waiting for its online payment cannot be moved by hand. */
export async function setShopOrderStatus(number: string, status: 'en_cours' | 'livree' | 'annulee'): Promise<boolean> {
	const r = await (await getDb()).collection('shop_orders').updateOne({ number, status: { $ne: 'en_attente' } }, { $set: { status } });
	return r.matchedCount > 0;
}

/* ------------------------------ customers ------------------------------ */

export interface CustomerRow {
	email: string;
	name: string;
	phone: string;
	city: string;
	createdAt: string;
	orders: number;
	spent: Array<{ currency: string; amount: number }>;
	lastOrder: string;
}

export async function listShopCustomers(q = ''): Promise<{ rows: CustomerRow[]; total: number; withOrders: number; repeat: number }> {
	const db = await getDb();
	const filter: Record<string, unknown> = {};
	const term = q.trim().slice(0, 80);
	if (term) {
		const re = new RegExp(escapeRe(term), 'i');
		filter.$or = [{ email: re }, { name: re }, { city: re }, { phone: re }];
	}
	const [users, orders, total] = await Promise.all([
		db.collection('shop_users').find(filter, { projection: { passwordHash: 0 } }).sort({ createdAt: -1 }).limit(500).toArray(),
		db
			.collection('shop_orders')
			.aggregate<{ _id: { email: string; currency: string }; n: number; amount: number; last: Date }>([
				{ $match: { status: { $in: PAID } } },
				{ $group: { _id: { email: '$email', currency: '$currency' }, n: { $sum: 1 }, amount: { $sum: '$total' }, last: { $max: '$createdAt' } } }
			])
			.toArray(),
		db.collection('shop_users').countDocuments({})
	]);

	const by = new Map<string, { orders: number; spent: Map<string, number>; last: Date }>();
	for (const o of orders) {
		const cur = by.get(o._id.email) ?? { orders: 0, spent: new Map(), last: o.last };
		cur.orders += o.n;
		cur.spent.set(o._id.currency, (cur.spent.get(o._id.currency) ?? 0) + o.amount);
		if (o.last > cur.last) cur.last = o.last;
		by.set(o._id.email, cur);
	}

	const rows = users.map((u) => {
		const email = String(u.email ?? u._id);
		const s = by.get(email);
		return {
			email,
			name: String(u.name ?? ''),
			phone: String(u.phone ?? ''),
			city: String(u.city ?? ''),
			createdAt: u.createdAt ? new Date(u.createdAt).toISOString() : '',
			orders: s?.orders ?? 0,
			spent: s ? [...s.spent.entries()].map(([currency, amount]) => ({ currency, amount: round2(amount) })) : [],
			lastOrder: s ? new Date(s.last).toISOString() : ''
		};
	});
	return { rows, total, withOrders: [...by.keys()].length, repeat: [...by.values()].filter((c) => c.orders > 1).length };
}

/* ------------------------------ extra statistics ------------------------------ */

export interface ShopExtra {
	currency: string;
	daily: Array<{ day: string; revenue: number; orders: number }>;
	revenue30: number;
	revenuePrev30: number;
	orders30: number;
	ordersPrev30: number;
	visitors30: number;
	/** Paid orders over shop visitors, 30 days, in percent. */
	conversion: number | null;
	cancelRate: number;
	awaitingPayment: number;
	byPayment: Array<{ method: string; n: number }>;
	repeatCustomers: number;
	customersWithOrders: number;
	cities: Array<{ city: string; n: number }>;
}

export async function getShopExtra(): Promise<ShopExtra> {
	const db = await getDb();
	const orders = db.collection('shop_orders');
	const since60 = dayStart(60);
	const since30 = dayStart(30);

	const recent = await orders
		.find({ createdAt: { $gte: since60 } }, { projection: { _id: 0, status: 1, total: 1, currency: 1, createdAt: 1, payment: 1, email: 1, 'customer.city': 1 } })
		.toArray();
	const paid = recent.filter((o) => PAID.includes(o.status));

	// One currency for the chart: the one that earned the most.
	const totals = new Map<string, number>();
	for (const o of paid) totals.set(o.currency, (totals.get(o.currency) ?? 0) + Number(o.total));
	const currency = [...totals.entries()].sort((a, b) => b[1] - a[1])[0]?.[0] ?? 'USD';
	const main = paid.filter((o) => o.currency === currency);
	const last = main.filter((o) => new Date(o.createdAt) >= since30);

	const perDay = new Map<string, { revenue: number; orders: number }>();
	for (const o of last) {
		const d = new Date(o.createdAt).toISOString().slice(0, 10);
		const cur = perDay.get(d) ?? { revenue: 0, orders: 0 };
		cur.revenue += Number(o.total);
		cur.orders++;
		perDay.set(d, cur);
	}
	const daily: ShopExtra['daily'] = [];
	for (let i = 29; i >= 0; i--) {
		const d = new Date();
		d.setHours(0, 0, 0, 0);
		d.setDate(d.getDate() - i);
		const key = d.toISOString().slice(0, 10);
		daily.push({ day: key, revenue: round2(perDay.get(key)?.revenue ?? 0), orders: perDay.get(key)?.orders ?? 0 });
	}

	const visits = await getCollection(COLLECTIONS.VISITS);
	const visitorsAgg = await visits
		.aggregate<{ n: number }>([{ $match: { site: 'shop', createdAt: { $gte: since30.toISOString() } } }, { $group: { _id: '$visitorId' } }, { $count: 'n' }])
		.toArray();
	const visitors30 = visitorsAgg[0]?.n ?? 0;

	const paid30 = paid.filter((o) => new Date(o.createdAt) >= since30);
	const all30 = recent.filter((o) => new Date(o.createdAt) >= since30 && o.status !== 'en_attente');
	const methods = new Map<string, number>();
	for (const o of paid30) methods.set(o.payment?.method ?? 'whatsapp', (methods.get(o.payment?.method ?? 'whatsapp') ?? 0) + 1);
	const cities = new Map<string, number>();
	for (const o of paid) {
		const c = String(o.customer?.city ?? '').trim();
		if (c) cities.set(c, (cities.get(c) ?? 0) + 1);
	}
	const perEmail = new Map<string, number>();
	for (const o of paid) perEmail.set(o.email, (perEmail.get(o.email) ?? 0) + 1);

	const prev = main.filter((o) => new Date(o.createdAt) < since30);
	return {
		currency,
		daily,
		revenue30: round2(last.reduce((a, o) => a + Number(o.total), 0)),
		revenuePrev30: round2(prev.reduce((a, o) => a + Number(o.total), 0)),
		orders30: last.length,
		ordersPrev30: prev.length,
		visitors30,
		conversion: visitors30 > 0 ? Math.round((paid30.length / visitors30) * 1000) / 10 : null,
		cancelRate: all30.length ? Math.round((all30.filter((o) => o.status === 'annulee').length / all30.length) * 100) : 0,
		awaitingPayment: recent.filter((o) => o.status === 'en_attente').length,
		byPayment: [...methods.entries()].map(([method, n]) => ({ method, n })).sort((a, b) => b.n - a.n),
		repeatCustomers: [...perEmail.values()].filter((n) => n > 1).length,
		customersWithOrders: perEmail.size,
		cities: [...cities.entries()].map(([city, n]) => ({ city, n })).sort((a, b) => b.n - a.n).slice(0, 6)
	};
}
