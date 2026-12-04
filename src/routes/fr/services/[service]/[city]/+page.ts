import { error } from '@sveltejs/kit';
import { findCity, findService } from '$lib/content/local';
import type { PageLoad } from './$types';

export const load: PageLoad = ({ params }) => {
	if (!findService(params.service) || !findCity(params.city)) throw error(404, 'Page not found');
	return { service: params.service, city: params.city };
};
