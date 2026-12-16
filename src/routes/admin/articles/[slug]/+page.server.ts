import { error } from '@sveltejs/kit';
import { SLUG_RE, getArticle } from '$lib/server/articles';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ params }) => {
	if (!SLUG_RE.test(params.slug) || params.slug.length > 120) throw error(404, 'Article introuvable');
	const article = await getArticle(params.slug);
	if (!article) throw error(404, 'Article introuvable');
	return {
		article: {
			slug: article.slug,
			title: article.title,
			excerpt: article.excerpt ?? { fr: '' },
			content: article.content ?? { fr: '' },
			author: article.author,
			date: String(article.date),
			tags: Array.isArray(article.tags) ? article.tags : [],
			readTime: Number(article.readTime) || 0,
			image: article.image ?? '',
			published: Boolean(article.published)
		}
	};
};
