import { COLLECTIONS, getCollection } from '$lib/server/db-collections';
import type { VisitMeta } from '$lib/server/visitor-meta';

export type SiteKey = 'main' | 'blog' | 'learn' | 'shop';
export const SUB_SITES = ['blog', 'learn', 'shop'] as const;

export interface VisitorRecord extends VisitMeta {
	id: string;
	/** Absent on older records and on the main site; 'blog', 'learn' or 'shop' for the other sites. */
	site?: SiteKey;
	createdAt: string;
}

export interface VisitorStats {
	totals: {
		visits: number;
		uniqueVisitors: number;
		today: number;
		countries: number;
	};
	byCountry: Array<{ country: string; countryCode: string; count: number }>;
	byPage: Array<{ path: string; count: number }>;
	byDevice: Array<{ device: string; count: number }>;
	byBrowser: Array<{ browser: string; count: number }>;
	byReferrer: Array<{ host: string; count: number }>;
	daily: Array<{ day: string; visits: number; unique: number }>;
	period: number | null;
	pagesPerVisitor: number;
	recent: VisitorRecord[];
}

const OWN_HOSTS = /(^|\.)elhoucineqara\.com$/i;

function referrerHost(ref: string): string {
	if (!ref) return '';
	try {
		const host = new URL(ref).hostname.replace(/^www\./, '');
		return OWN_HOSTS.test(host) ? '' : host;
	} catch {
		return '';
	}
}

/** Which records belong to a site: the main site is everything that is not tagged with another site. */
function siteQuery(site: SiteKey): Record<string, unknown> {
	return site === 'main' ? { site: { $nin: [...SUB_SITES] } } : { site };
}

export function parseSite(v: string | null): SiteKey {
	return v === 'blog' || v === 'learn' || v === 'shop' ? v : 'main';
}

/** Rows for the CSV export, newest first. */
export async function getVisitsForExport(days: number | null, site: SiteKey = 'main', limit = 5000): Promise<VisitorRecord[]> {
	const col = await collection();
	const since = sinceIso(days);
	return col
		.find(since ? { ...siteQuery(site), createdAt: { $gte: since } } : siteQuery(site))
		.sort({ createdAt: -1 })
		.limit(limit)
		.toArray();
}

function sinceIso(days: number | null): string | null {
	if (!days) return null;
	const d = new Date();
	d.setHours(0, 0, 0, 0);
	d.setDate(d.getDate() - (days - 1));
	return d.toISOString();
}

async function collection() {
	return getCollection<VisitorRecord>(COLLECTIONS.VISITS);
}

export async function recordVisit(meta: VisitMeta): Promise<void> {
	const entry: VisitorRecord = {
		...meta,
		id: crypto.randomUUID(),
		createdAt: new Date().toISOString()
	};
	await (await collection()).insertOne(entry);
}

function startOfToday(): string {
	const d = new Date();
	d.setHours(0, 0, 0, 0);
	return d.toISOString();
}

export async function getVisitorStats(days: number | null = null, limit = 50, site: SiteKey = 'main'): Promise<VisitorStats> {
	const col = await collection();
	const today = startOfToday();
	const since = sinceIso(days);
	const filter: Record<string, unknown> = since ? { ...siteQuery(site), createdAt: { $gte: since } } : siteQuery(site);
	const base: Record<string, unknown>[] = [{ $match: filter }];

	const [totalsAgg, byCountry, byPage, byDevice, byBrowser, referrers, daily, recent, uniqueAgg] =
		await Promise.all([
			col
				.aggregate<{ visits: number; today: number; countries: number }>([
					...base,
					{
						$facet: {
							all: [{ $count: 'visits' }],
							today: [{ $match: { createdAt: { $gte: today } } }, { $count: 'today' }],
							countries: [{ $group: { _id: '$countryCode' } }, { $count: 'countries' }]
						}
					},
					{
						$project: {
							visits: { $ifNull: [{ $arrayElemAt: ['$all.visits', 0] }, 0] },
							today: { $ifNull: [{ $arrayElemAt: ['$today.today', 0] }, 0] },
							countries: { $ifNull: [{ $arrayElemAt: ['$countries.countries', 0] }, 0] }
						}
					}
				])
				.toArray(),
			col
				.aggregate<{ country: string; countryCode: string; count: number }>([
					...base,
					{ $group: { _id: { countryCode: '$countryCode', country: '$country' }, count: { $sum: 1 } } },
					{ $sort: { count: -1 } },
					{ $limit: 20 },
					{ $project: { _id: 0, countryCode: '$_id.countryCode', country: '$_id.country', count: 1 } }
				])
				.toArray(),
			col
				.aggregate<{ path: string; count: number }>([
					...base,
					{ $group: { _id: '$path', count: { $sum: 1 } } },
					{ $sort: { count: -1 } },
					{ $limit: 15 },
					{ $project: { _id: 0, path: '$_id', count: 1 } }
				])
				.toArray(),
			col
				.aggregate<{ device: string; count: number }>([
					...base,
					{ $group: { _id: '$device', count: { $sum: 1 } } },
					{ $sort: { count: -1 } },
					{ $project: { _id: 0, device: '$_id', count: 1 } }
				])
				.toArray(),
			col
				.aggregate<{ browser: string; count: number }>([
					...base,
					{ $group: { _id: '$browser', count: { $sum: 1 } } },
					{ $sort: { count: -1 } },
					{ $limit: 8 },
					{ $project: { _id: 0, browser: '$_id', count: 1 } }
				])
				.toArray(),
			col
				.aggregate<{ _id: string; count: number }>([
					...base,
					{ $match: { referrer: { $nin: ['', null] } } },
					{ $group: { _id: '$referrer', count: { $sum: 1 } } },
					{ $sort: { count: -1 } },
					{ $limit: 300 }
				])
				.toArray(),
			col
				.aggregate<{ _id: string; visits: number; visitors: string[] }>([
					...base,
					{
						$group: {
							_id: { $substrBytes: ['$createdAt', 0, 10] },
							visits: { $sum: 1 },
							visitors: { $addToSet: '$visitorId' }
						}
					},
					{ $sort: { _id: -1 } },
					{ $limit: 120 }
				])
				.toArray(),
			col.find(filter).sort({ createdAt: -1 }).limit(limit).toArray(),
			col.aggregate<{ n: number }>([...base, { $group: { _id: '$visitorId' } }, { $count: 'n' }]).toArray()
		]);

	const totals = totalsAgg[0] ?? { visits: 0, today: 0, countries: 0 };
	const unique = uniqueAgg[0]?.n ?? 0;

	const byHost = new Map<string, number>();
	for (const r of referrers) {
		const host = referrerHost(r._id);
		if (host) byHost.set(host, (byHost.get(host) ?? 0) + r.count);
	}
	const byReferrer = [...byHost.entries()]
		.map(([host, count]) => ({ host, count }))
		.sort((a, b) => b.count - a.count)
		.slice(0, 10);

	return {
		totals: {
			visits: totals.visits,
			today: totals.today,
			countries: totals.countries,
			uniqueVisitors: unique
		},
		byCountry,
		byPage,
		byDevice,
		byBrowser,
		byReferrer,
		daily: daily.map((d) => ({ day: d._id, visits: d.visits, unique: d.visitors.length })).reverse(),
		period: days,
		pagesPerVisitor: unique ? Math.round((totals.visits / unique) * 10) / 10 : 0,
		recent
	};
}
