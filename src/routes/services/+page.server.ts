import { redirect } from '@sveltejs/kit';

// Services now live in a section of the About page: permanent redirect keeps old links and rankings.
export const load = () => {
	redirect(301, '/about#services');
};
