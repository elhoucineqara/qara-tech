import { error } from '@sveltejs/kit';
import { getArticlesOverview, listArticles } from '$lib/server/articles';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async () => {
	try {
		const posts = await listArticles();
		return { posts, overview: await getArticlesOverview(posts) };
	} catch (err) {
		console.error('Error loading articles in admin:', err);
		throw error(500, 'Erreur lors du chargement des articles');
	}
};
