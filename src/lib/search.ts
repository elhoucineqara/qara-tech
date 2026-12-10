/** Cross-site search shared by the four sites (same file in each repo). */
export type Site = 'main' | 'learn' | 'blog' | 'shop';
export type Kind = 'page' | 'service' | 'project' | 'course' | 'lesson' | 'quiz' | 'post' | 'product';

export interface Item {
	site: Site;
	kind: Kind;
	title: string;
	sub?: string;
	text?: string;
	/** Absolute URL. */
	href: string;
	/** Shown when the search box is empty. */
	top?: boolean;
}

export const SITE_URLS: Record<Site, string> = {
	main: 'https://elhoucineqara.com',
	learn: 'https://learn.elhoucineqara.com',
	blog: 'https://blog.elhoucineqara.com',
	shop: 'https://shop.elhoucineqara.com'
};
export const SITE_ORDER: Site[] = ['main', 'learn', 'blog', 'shop'];

/** Lowercase and strip accents without changing the string length, so match positions stay valid. */
export const norm = (s: string) =>
	s
		.split('')
		.map((c) => {
			const n = c.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
			return n.length === 1 ? n : c.toLowerCase().length === 1 ? c.toLowerCase() : c;
		})
		.join('');

const tokens = (q: string) => norm(q).split(/\s+/).filter(Boolean);

export interface Hit {
	item: Item;
	score: number;
}

export function search(items: Item[], q: string, site: Site | 'all', limit = 40): Hit[] {
	const pool = site === 'all' ? items : items.filter((i) => i.site === site);
	const toks = tokens(q);
	if (!toks.length) return pool.filter((i) => i.top).map((item) => ({ item, score: 0 }));
	const hits: Hit[] = [];
	for (const item of pool) {
		const nt = norm(item.title);
		const ns = norm(item.sub ?? '');
		const nx = norm(item.text ?? '');
		let score = 0;
		let ok = true;
		for (const tk of toks) {
			let s = 0;
			if (nt.startsWith(tk)) s = 120;
			else if (nt.includes(' ' + tk)) s = 100;
			else if (nt.includes(tk)) s = 60;
			else if (ns.includes(tk)) s = 30;
			else if (nx.includes(tk)) s = 10;
			if (!s) {
				ok = false;
				break;
			}
			score += s;
		}
		if (!ok) continue;
		if (item.kind === 'course' || item.kind === 'page') score += 5;
		hits.push({ item, score });
	}
	return hits.sort((a, b) => b.score - a.score).slice(0, limit);
}

/** Splits a text in [text, isMatch] segments for highlighting. */
export function highlight(text: string, q: string): [string, boolean][] {
	const toks = tokens(q);
	const n = norm(text);
	if (!toks.length || n.length !== text.length) return [[text, false]];
	const mark = new Array(text.length).fill(false);
	for (const tk of toks) {
		let i = n.indexOf(tk);
		while (i !== -1) {
			for (let k = i; k < i + tk.length; k++) mark[k] = true;
			i = n.indexOf(tk, i + tk.length);
		}
	}
	const out: [string, boolean][] = [];
	let cur = '';
	let on = mark[0] ?? false;
	for (let i = 0; i < text.length; i++) {
		if (mark[i] !== on) {
			out.push([cur, on]);
			cur = '';
			on = mark[i];
		}
		cur += text[i];
	}
	if (cur) out.push([cur, on]);
	return out;
}

const cache = new Map<string, Promise<Item[]>>();

async function fetchIndex(site: Site, lang: string, current: Site): Promise<Item[]> {
	const base = site === current ? '' : SITE_URLS[site];
	const ctl = new AbortController();
	const timer = setTimeout(() => ctl.abort(), 5000);
	try {
		const res = await fetch(`${base}/search-index.json?lang=${lang}`, { signal: ctl.signal });
		if (!res.ok) return [];
		const data = await res.json();
		return Array.isArray(data) ? (data as Item[]) : [];
	} catch {
		return [];
	} finally {
		clearTimeout(timer);
	}
}

/** Loads the index of every site (once per language). A site that does not answer is simply left out. */
export function loadAll(lang: string, current: Site): Promise<Item[]> {
	const key = `${lang}:${current}`;
	let p = cache.get(key);
	if (!p) {
		p = Promise.all(SITE_ORDER.map((s) => fetchIndex(s, lang, current))).then((all) => all.flat());
		cache.set(key, p);
		// Do not keep a result with a missing site for ever.
		p.then((r) => {
			if (new Set(r.map((i) => i.site)).size < SITE_ORDER.length) setTimeout(() => cache.delete(key), 30000);
		});
	}
	return p;
}

export const jsonResponse = (items: Item[], maxAge = 3600) =>
	new Response(JSON.stringify(items), {
		headers: {
			'content-type': 'application/json; charset=utf-8',
			'access-control-allow-origin': '*',
			'x-robots-tag': 'noindex',
			'cache-control': `public, max-age=300, s-maxage=${maxAge}, stale-while-revalidate=86400`
		}
	});
