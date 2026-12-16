import { COLLECTIONS, getCollection } from '$lib/server/db-collections';

/* Articles of the blog: the same documents the blog site reads through /api/public/blog. */

export interface Article {
	slug: string;
	title: { fr: string; en?: string };
	excerpt: { fr: string; en?: string };
	content: { fr: string; en?: string };
	author: string;
	/** ISO date shown on the blog. */
	date: string;
	tags: string[];
	/** Minutes. */
	readTime: number;
	image: string;
	published: boolean;
	/** Set once the article is saved from the admin: the "update long articles" button then leaves it alone. */
	manualEdit?: boolean;
	updatedAt?: Date | string;
}

export type ArticleInput = Pick<Article, 'slug' | 'title' | 'excerpt' | 'content' | 'author' | 'date' | 'tags' | 'readTime' | 'image' | 'published'>;

import { SLUG_RE, readTimeFor, slugify, wordCount } from '$lib/utils/articles';
export { SLUG_RE, readTimeFor, slugify, wordCount };
export const DEFAULT_AUTHOR = 'El Houcine QARA';

const str = (v: unknown, max: number) => String(v ?? '').trim().slice(0, max);

/** Checks and cleans what the editor sends. Returns an error message in French, or the clean article. */
export function parseArticle(body: unknown, forcedSlug?: string): { ok: true; value: ArticleInput } | { ok: false; error: string } {
	// eslint-disable-next-line @typescript-eslint/no-explicit-any
	const b = (body ?? {}) as Record<string, any>;
	const titleFr = str(b.title?.fr, 200);
	if (titleFr.length < 3) return { ok: false, error: 'Le titre français est obligatoire (3 caractères minimum).' };

	const slug = forcedSlug ?? (str(b.slug, 120) || slugify(titleFr));
	if (!SLUG_RE.test(slug) || slug.length > 120) return { ok: false, error: "L'adresse ne peut contenir que des minuscules, des chiffres et des tirets." };

	const contentFr = String(b.content?.fr ?? '').slice(0, 200_000);
	const published = b.published === true;
	if (published && wordCount(contentFr) < 30) return { ok: false, error: 'Un article publié doit avoir un texte français (30 mots minimum). Enregistrez-le en brouillon sinon.' };

	const image = str(b.image, 500);
	if (image && !/^https:\/\//.test(image) && !image.startsWith('/')) return { ok: false, error: "L'image doit être une adresse https:// ou un chemin commençant par /." };

	const when = b.date ? new Date(b.date) : new Date();
	if (Number.isNaN(when.getTime())) return { ok: false, error: 'Date invalide.' };

	const rawTags: unknown[] = Array.isArray(b.tags) ? b.tags : String(b.tags ?? '').split(',');
	const tags = [...new Set(rawTags.map((t) => str(t, 40)).filter(Boolean))].slice(0, 10);

	const optional = (v: unknown, max: number) => {
		const s = String(v ?? '').slice(0, max);
		return s.trim() ? s : undefined;
	};
	const titleEn = optional(b.title?.en, 200);
	const excerptEn = optional(b.excerpt?.en, 400);
	const contentEn = optional(b.content?.en, 200_000);

	const minutes = Math.round(Number(b.readTime));
	return {
		ok: true,
		value: {
			slug,
			title: { fr: titleFr, ...(titleEn ? { en: titleEn.trim() } : {}) },
			excerpt: { fr: str(b.excerpt?.fr, 400), ...(excerptEn ? { en: excerptEn.trim() } : {}) },
			content: { fr: contentFr, ...(contentEn ? { en: contentEn } : {}) },
			author: str(b.author, 80) || DEFAULT_AUTHOR,
			date: when.toISOString(),
			tags,
			readTime: Number.isFinite(minutes) && minutes > 0 ? Math.min(minutes, 240) : readTimeFor(wordCount(contentFr)),
			image,
			published
		}
	};
}

const col = () => getCollection<Article & { createdAt?: Date }>(COLLECTIONS.BLOG_POSTS);

export async function getArticle(slug: string): Promise<Article | null> {
	const doc = await (await col()).findOne({ slug }, { projection: { _id: 0 } });
	return (doc as Article | null) ?? null;
}

export class SlugTaken extends Error {}

export async function createArticle(input: ArticleInput): Promise<void> {
	const c = await col();
	if (await c.findOne({ slug: input.slug }, { projection: { _id: 1 } })) throw new SlugTaken();
	await c.insertOne({ ...input, manualEdit: true, createdAt: new Date(), updatedAt: new Date() });
}

/** The address (slug) never changes: the blog, search engines and shared links depend on it. */
export async function updateArticle(slug: string, input: ArticleInput): Promise<boolean> {
	const { slug: _slug, ...fields } = input;
	const unset: Record<string, ''> = {};
	if (!input.title.en) unset['title.en'] = '';
	if (!input.excerpt.en) unset['excerpt.en'] = '';
	if (!input.content.en) unset['content.en'] = '';
	const result = await (await col()).updateOne(
		{ slug },
		{ $set: { ...fields, manualEdit: true, updatedAt: new Date() }, ...(Object.keys(unset).length ? { $unset: unset } : {}) }
	);
	return result.matchedCount > 0;
}

export async function deleteArticle(slug: string): Promise<boolean> {
	return (await (await col()).deleteOne({ slug })).deletedCount > 0;
}

/* ------------------------------ statistics ------------------------------ */

const dayStart = (n: number) => {
	const d = new Date();
	d.setHours(0, 0, 0, 0);
	d.setDate(d.getDate() - (n - 1));
	return d.toISOString();
};
const pathsOf = (slug: string) => [`/${slug}`, `/${slug}/`];
const OWN = /(^|\.)elhoucineqara\.com$/i;
const host = (ref: string) => {
	if (!ref) return 'Direct';
	try {
		const h = new URL(ref).hostname.replace(/^www\./, '');
		return OWN.test(h) ? 'Interne' : h;
	} catch {
		return 'Direct';
	}
};
const lastDays = (counts: Map<string, number>, n: number) => {
	const out: Array<{ day: string; views: number }> = [];
	for (let i = n - 1; i >= 0; i--) {
		const d = new Date();
		d.setHours(0, 0, 0, 0);
		d.setDate(d.getDate() - i);
		const key = d.toISOString().slice(0, 10);
		out.push({ day: key, views: counts.get(key) ?? 0 });
	}
	return out;
};

export interface ArticleRow {
	slug: string;
	title: { fr: string; en?: string };
	author: string;
	date: string;
	tags: string[];
	published: boolean;
	hasImage: boolean;
	hasEnglish: boolean;
	words: number;
	readTime: number;
	views: number;
	views30: number;
	views7: number;
	readers30: number;
}

/** Every article with its reads: all time, 30 days, 7 days, and distinct readers over 30 days. */
export async function listArticles(): Promise<ArticleRow[]> {
	const posts = await (await col())
		.find({}, { projection: { slug: 1, title: 1, author: 1, date: 1, tags: 1, published: 1, image: 1, readTime: 1, 'content.fr': 1, 'content.en': 1 } })
		.sort({ date: -1 })
		.toArray();

	const visits = await getCollection(COLLECTIONS.VISITS);
	const since30 = dayStart(30);
	const since7 = dayStart(7);
	const rows = await visits
		.aggregate<{ _id: string; views: number; views30: number; views7: number; readers: string[] }>([
			{ $match: { site: 'blog' } },
			{
				$group: {
					_id: '$path',
					views: { $sum: 1 },
					views30: { $sum: { $cond: [{ $gte: ['$createdAt', since30] }, 1, 0] } },
					views7: { $sum: { $cond: [{ $gte: ['$createdAt', since7] }, 1, 0] } },
					readers: { $addToSet: { $cond: [{ $gte: ['$createdAt', since30] }, '$visitorId', '$$REMOVE'] } }
				}
			}
		])
		.toArray();

	// "/slug" and "/slug/" are the same article.
	const byPath = new Map<string, { views: number; views30: number; views7: number; readers: Set<string> }>();
	for (const r of rows) {
		const key = String(r._id ?? '').replace(/^\//, '').replace(/\/$/, '');
		const cur = byPath.get(key) ?? { views: 0, views30: 0, views7: 0, readers: new Set<string>() };
		cur.views += r.views;
		cur.views30 += r.views30;
		cur.views7 += r.views7;
		for (const v of r.readers) if (v) cur.readers.add(v);
		byPath.set(key, cur);
	}

	return posts.map((p) => {
		const v = byPath.get(String(p.slug));
		return {
			slug: String(p.slug),
			title: p.title as ArticleRow['title'],
			author: String(p.author ?? DEFAULT_AUTHOR),
			date: String(p.date),
			tags: Array.isArray(p.tags) ? (p.tags as string[]) : [],
			published: Boolean(p.published),
			hasImage: Boolean(p.image),
			hasEnglish: Boolean(p.content?.en),
			words: wordCount(p.content?.fr ?? p.content?.en),
			readTime: Number(p.readTime) || 0,
			views: v?.views ?? 0,
			views30: v?.views30 ?? 0,
			views7: v?.views7 ?? 0,
			readers30: v?.readers.size ?? 0
		};
	});
}

export interface ArticleStats {
	views: number;
	views7: number;
	views30: number;
	readers: number;
	returning: number;
	/** One entry per day of the last 30 days, zero-filled. */
	daily: Array<{ day: string; views: number }>;
	countries: Array<{ code: string; name: string; n: number }>;
	devices: Array<{ name: string; n: number }>;
	browsers: Array<{ name: string; n: number }>;
	referrers: Array<{ name: string; n: number }>;
	languages: Array<{ name: string; n: number }>;
	recent: Array<{ at: string; country: string; countryCode: string; city: string; device: string; browser: string; referrer: string }>;
}

export async function getArticleStats(slug: string): Promise<ArticleStats> {
	const visits = await getCollection(COLLECTIONS.VISITS);
	const since30 = dayStart(30);
	const since7 = dayStart(7);

	const all = await visits
		.find(
			{ site: 'blog', path: { $in: pathsOf(slug) } },
			{ projection: { _id: 0, createdAt: 1, visitorId: 1, country: 1, countryCode: 1, city: 1, device: 1, browser: 1, referrer: 1, language: 1 } }
		)
		.sort({ createdAt: -1 })
		.limit(20000)
		.toArray();

	const tally = (key: (v: (typeof all)[number]) => string, limit = 8) => {
		const m = new Map<string, number>();
		for (const v of all) {
			const k = key(v) || 'Inconnu';
			m.set(k, (m.get(k) ?? 0) + 1);
		}
		return [...m.entries()].map(([name, n]) => ({ name, n })).sort((a, b) => b.n - a.n).slice(0, limit);
	};

	const perVisitor = new Map<string, number>();
	const perDay = new Map<string, number>();
	const countries = new Map<string, { name: string; n: number }>();
	let views7 = 0;
	let views30 = 0;
	for (const v of all) {
		perVisitor.set(v.visitorId, (perVisitor.get(v.visitorId) ?? 0) + 1);
		if (v.createdAt >= since30) {
			views30++;
			const d = v.createdAt.slice(0, 10);
			perDay.set(d, (perDay.get(d) ?? 0) + 1);
		}
		if (v.createdAt >= since7) views7++;
		const code = v.countryCode || 'XX';
		const cur = countries.get(code) ?? { name: v.country || 'Inconnu', n: 0 };
		cur.n++;
		countries.set(code, cur);
	}

	return {
		views: all.length,
		views7,
		views30,
		readers: perVisitor.size,
		returning: [...perVisitor.values()].filter((n) => n > 1).length,
		daily: lastDays(perDay, 30),
		countries: [...countries.entries()].map(([code, c]) => ({ code, name: c.name, n: c.n })).sort((a, b) => b.n - a.n).slice(0, 8),
		devices: tally((v) => v.device),
		browsers: tally((v) => v.browser, 6),
		referrers: tally((v) => host(v.referrer ?? ''), 8),
		languages: tally((v) => String(v.language ?? '').slice(0, 2).toLowerCase(), 5),
		recent: all.slice(0, 15).map((v) => ({
			at: v.createdAt,
			country: v.country || 'Inconnu',
			countryCode: v.countryCode || 'XX',
			city: v.city || '',
			device: v.device || '',
			browser: v.browser || '',
			referrer: host(v.referrer ?? '')
		}))
	};
}

export interface ArticlesOverview {
	articles: number;
	published: number;
	drafts: number;
	noImage: number;
	noEnglish: number;
	short: number;
	words: number;
	views30: number;
	viewsPrev30: number;
	readers30: number;
	neverRead: number;
	daily: Array<{ day: string; views: number }>;
	referrers: Array<{ name: string; n: number }>;
	countries: Array<{ code: string; name: string; n: number }>;
	tags: Array<{ tag: string; articles: number; views30: number }>;
}

/** Whole-blog figures for the dashboard above the article list. */
export async function getArticlesOverview(rows: ArticleRow[]): Promise<ArticlesOverview> {
	const visits = await getCollection(COLLECTIONS.VISITS);
	const since30 = dayStart(30);
	const recent = await visits
		.find({ site: 'blog', createdAt: { $gte: dayStart(60) } }, { projection: { _id: 0, createdAt: 1, visitorId: 1, country: 1, countryCode: 1, referrer: 1 } })
		.limit(50000)
		.toArray();

	const last = recent.filter((v) => v.createdAt >= since30);
	const perDay = new Map<string, number>();
	const refs = new Map<string, number>();
	const ctr = new Map<string, { name: string; n: number }>();
	for (const v of last) {
		const d = v.createdAt.slice(0, 10);
		perDay.set(d, (perDay.get(d) ?? 0) + 1);
		const h = host(v.referrer ?? '');
		refs.set(h, (refs.get(h) ?? 0) + 1);
		const code = v.countryCode || 'XX';
		const cur = ctr.get(code) ?? { name: v.country || 'Inconnu', n: 0 };
		cur.n++;
		ctr.set(code, cur);
	}

	const published = rows.filter((r) => r.published);
	const tags = new Map<string, { articles: number; views30: number }>();
	for (const r of published)
		for (const t of r.tags) {
			const cur = tags.get(t) ?? { articles: 0, views30: 0 };
			cur.articles++;
			cur.views30 += r.views30;
			tags.set(t, cur);
		}

	return {
		articles: rows.length,
		published: published.length,
		drafts: rows.length - published.length,
		noImage: published.filter((r) => !r.hasImage).length,
		noEnglish: published.filter((r) => !r.hasEnglish).length,
		short: published.filter((r) => r.words < 600).length,
		words: published.reduce((a, r) => a + r.words, 0),
		views30: last.length,
		viewsPrev30: recent.length - last.length,
		readers30: new Set(last.map((v) => v.visitorId)).size,
		neverRead: published.filter((r) => r.views === 0).length,
		daily: lastDays(perDay, 30),
		referrers: [...refs.entries()].map(([name, n]) => ({ name, n })).sort((a, b) => b.n - a.n).slice(0, 6),
		countries: [...ctr.entries()].map(([code, c]) => ({ code, name: c.name, n: c.n })).sort((a, b) => b.n - a.n).slice(0, 6),
		tags: [...tags.entries()].map(([tag, t]) => ({ tag, ...t })).sort((a, b) => b.views30 - a.views30 || b.articles - a.articles).slice(0, 10)
	};
}
