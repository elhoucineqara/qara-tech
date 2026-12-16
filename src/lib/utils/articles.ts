/* Pure helpers shared by the article editor (browser) and the article API (server). */

export const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export function slugify(text: string): string {
	return (
		text
			.toLowerCase()
			.normalize('NFD')
			.replace(/[̀-ͯ]/g, '')
			.replace(/[^a-z0-9]+/g, '-')
			.replace(/^-+|-+$/g, '')
			.slice(0, 90)
			.replace(/-+$/, '') || 'article'
	);
}

export const wordCount = (s: unknown) => String(s ?? '').split(/\s+/).filter(Boolean).length;

/** About 220 words a minute, never less than one minute. */
export const readTimeFor = (words: number) => Math.max(1, Math.round(words / 220));

/** What the editor works on. */
export interface EditableArticle {
	slug: string;
	title: { fr: string; en?: string };
	excerpt: { fr: string; en?: string };
	content: { fr: string; en?: string };
	author: string;
	date: string;
	tags: string[];
	readTime: number;
	image: string;
	published: boolean;
}
