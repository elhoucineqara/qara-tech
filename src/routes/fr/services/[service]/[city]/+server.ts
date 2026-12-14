import { redirect } from '@sveltejs/kit';
import type { RequestHandler } from './$types';

/** Former city landing pages: send visitors and search engines to the service page. */
export const GET: RequestHandler = ({ params }) => {
	throw redirect(301, `/fr/services/${params.service}`);
};
