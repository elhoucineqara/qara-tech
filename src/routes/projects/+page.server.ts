import { redirect } from '@sveltejs/kit';

// Projects now live in a section of the About page.
export const load = () => {
	redirect(301, '/about#projects');
};
