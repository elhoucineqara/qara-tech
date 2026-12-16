import { json } from '@sveltejs/kit';
import { getDb } from '$lib/server/mongodb';
import { LEARN_COURSES, type StoredCourse } from '$lib/server/learn-courses';
import type { RequestHandler } from './$types';

/** Published courses (full content) for the learn site (learn.elhoucineqara.com). */
export const GET: RequestHandler = async () => {
	const docs = await (await getDb())
		.collection<StoredCourse>(LEARN_COURSES)
		.find({ published: true }, { projection: { _id: 0, published: 0, createdAt: 0 } })
		.sort({ createdAt: 1 })
		.toArray();
	return json(
		{ courses: docs },
		{ headers: { 'cache-control': 'public, s-maxage=60, stale-while-revalidate=600', 'access-control-allow-origin': '*' } }
	);
};
