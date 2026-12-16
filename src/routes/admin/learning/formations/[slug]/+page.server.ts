import { error } from '@sveltejs/kit';
import { getStoredCourse } from '$lib/server/learn-courses';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ params }) => {
	const course = await getStoredCourse(params.slug);
	if (!course) throw error(404, 'Formation introuvable');
	return { course };
};
