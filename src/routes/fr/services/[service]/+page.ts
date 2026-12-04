import { error } from '@sveltejs/kit';
import { findService } from '$lib/content/local';
import type { PageLoad } from './$types';

export const load: PageLoad = ({ params }) => {
	if (!findService(params.service)) throw error(404, 'Service not found');
	return { slug: params.service };
};
