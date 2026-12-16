import { json } from '@sveltejs/kit';
import { ADMIN_COOKIE, verifyAdminToken } from '$lib/server/admin-auth';
import { CourseSlugTaken, createCourse, listStoredCourses, triggerLearnRebuild } from '$lib/server/learn-courses';
import type { RequestHandler } from './$types';

export const GET: RequestHandler = async ({ cookies }) => {
	if (!verifyAdminToken(cookies.get(ADMIN_COOKIE))) return json({ error: 'Non autorisé' }, { status: 401 });
	return json({ courses: await listStoredCourses() });
};

export const POST: RequestHandler = async ({ cookies, request }) => {
	if (!verifyAdminToken(cookies.get(ADMIN_COOKIE))) return json({ error: 'Non autorisé' }, { status: 401 });
	try {
		const course = await createCourse(await request.json());
		if (course.published) await triggerLearnRebuild();
		return json({ course }, { status: 201 });
	} catch (e) {
		return json({ error: (e as Error).message }, { status: e instanceof CourseSlugTaken ? 409 : 400 });
	}
};
