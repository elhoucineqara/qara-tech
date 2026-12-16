import { json } from '@sveltejs/kit';
import { ADMIN_COOKIE, verifyAdminToken } from '$lib/server/admin-auth';
import { deleteCourse, getStoredCourse, setCoursePublished, triggerLearnRebuild, updateCourse } from '$lib/server/learn-courses';
import type { RequestHandler } from './$types';

const deny = () => json({ error: 'Non autorisé' }, { status: 401 });
const missing = () => json({ error: 'Formation introuvable' }, { status: 404 });

export const GET: RequestHandler = async ({ cookies, params }) => {
	if (!verifyAdminToken(cookies.get(ADMIN_COOKIE))) return deny();
	const course = await getStoredCourse(params.slug);
	return course ? json({ course }) : missing();
};

export const PUT: RequestHandler = async ({ cookies, params, request }) => {
	if (!verifyAdminToken(cookies.get(ADMIN_COOKIE))) return deny();
	try {
		const course = await updateCourse(params.slug, await request.json());
		if (course) await triggerLearnRebuild();
		return course ? json({ course }) : missing();
	} catch (e) {
		return json({ error: (e as Error).message }, { status: 400 });
	}
};

export const PATCH: RequestHandler = async ({ cookies, params, request }) => {
	if (!verifyAdminToken(cookies.get(ADMIN_COOKIE))) return deny();
	const { published } = await request.json().catch(() => ({}));
	if (typeof published !== 'boolean') return json({ error: 'Valeur invalide' }, { status: 400 });
	if (!(await setCoursePublished(params.slug, published))) return missing();
	await triggerLearnRebuild();
	return json({ ok: true });
};

export const DELETE: RequestHandler = async ({ cookies, params }) => {
	if (!verifyAdminToken(cookies.get(ADMIN_COOKIE))) return deny();
	if (!(await deleteCourse(params.slug))) return missing();
	await triggerLearnRebuild();
	return json({ ok: true });
};
