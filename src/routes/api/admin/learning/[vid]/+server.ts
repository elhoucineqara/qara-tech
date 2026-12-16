import { json } from '@sveltejs/kit';
import { ADMIN_COOKIE, verifyAdminToken } from '$lib/server/admin-auth';
import { deleteLearner, getLearnerDetail } from '$lib/server/learn-stats';
import type { RequestHandler } from './$types';

export const GET: RequestHandler = async ({ cookies, params }) => {
	if (!verifyAdminToken(cookies.get(ADMIN_COOKIE))) {
		return json({ error: 'Unauthorized' }, { status: 401 });
	}
	if (!/^[0-9a-f-]{20,40}$/i.test(params.vid)) return json({ error: 'Bad id' }, { status: 400 });
	return json({ detail: await getLearnerDetail(params.vid) });
};

export const DELETE: RequestHandler = async ({ cookies, params }) => {
	if (!verifyAdminToken(cookies.get(ADMIN_COOKIE))) return json({ error: 'Non autorisé' }, { status: 401 });
	if (!/^[0-9a-f-]{20,40}$/i.test(params.vid)) return json({ error: 'Identifiant invalide' }, { status: 400 });
	return json({ deleted: await deleteLearner(params.vid) });
};
