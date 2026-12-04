import { redirect } from '@sveltejs/kit';

// Folded into the About page: keeps old links working and avoids thin pages.
export const load = () => {
	throw redirect(301, '/about');
};
