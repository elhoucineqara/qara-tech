import { json } from '@sveltejs/kit';
import { ADMIN_COOKIE, verifyAdminToken } from '$lib/server/admin-auth';
import { getCourseDetail } from '$lib/server/learn-stats';
import type { RequestHandler } from './$types';

export const GET: RequestHandler = async ({ cookies, params }) => {
	if (!verifyAdminToken(cookies.get(ADMIN_COOKIE))) return json({ error: 'Non autorisé' }, { status: 401 });
	if (!/^[a-z0-9-]{1,40}$/i.test(params.course)) return json({ error: 'Formation invalide' }, { status: 400 });
	return json({ detail: await getCourseDetail(params.course) });
};
