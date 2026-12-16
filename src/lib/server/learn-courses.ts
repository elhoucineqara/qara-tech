import { getDb } from '$lib/server/mongodb';
import { SLUG_RE } from '$lib/utils/articles';

/* Courses of learn.elhoucineqara.com stored in the database (collection learn_courses),
   so they can be created and edited from the admin. Same shape as the Course type of the learn site. */

export const LEARN_COURSES = 'learn_courses';

export interface Question { q: string; options: string[]; answer: number; explain: string }
export interface Lesson {
	slug: string;
	title: string;
	summary: string;
	minutes: number;
	video?: string;
	content: string;
	exercise?: { prompt: string; solution: string };
	quiz: Question[];
}
export interface Module { slug: string; title: string; summary: string; lessons: Lesson[]; quiz?: Question[] }
export interface Course {
	slug: string;
	title: string;
	description: string;
	level: string;
	icon: string;
	image?: string;
	outcomes: string[];
	prerequisites: string;
	modules: Module[];
}
export interface StoredCourse extends Course { published: boolean; createdAt: string; updatedAt: string }

export class CourseSlugTaken extends Error {}

const col = async () => (await getDb()).collection<StoredCourse & { _id: string }>(LEARN_COURSES);
const str = (v: unknown) => String(v ?? '').trim();

function parseQuestions(v: unknown, where: string): Question[] {
	if (v == null) return [];
	if (!Array.isArray(v)) throw new Error(`${where} : quiz invalide`);
	return v.map((raw, i) => {
		const r = (raw ?? {}) as Record<string, unknown>;
		const options = (Array.isArray(r.options) ? r.options : []).map(str).filter(Boolean);
		const answer = Number(r.answer);
		const w = `${where}, question ${i + 1}`;
		if (!str(r.q)) throw new Error(`${w} : énoncé manquant`);
		if (options.length < 2 || options.length > 6) throw new Error(`${w} : entre 2 et 6 réponses`);
		if (!Number.isInteger(answer) || answer < 0 || answer >= options.length) throw new Error(`${w} : bonne réponse invalide`);
		return { q: str(r.q), options, answer, explain: str(r.explain) };
	});
}

const uniq = (slugs: string[], what: string) => {
	const d = slugs.find((s, i) => slugs.indexOf(s) !== i);
	if (d) throw new Error(`${what} en double : « ${d} »`);
};

/** Checks and cleans a course (admin form or imported JSON). Error messages are in French. */
export function parseCourse(body: unknown, forcedSlug?: string): Course & { published: boolean } {
	const b = (body ?? {}) as Record<string, unknown>;
	const slug = forcedSlug ?? str(b.slug).toLowerCase();
	if (!SLUG_RE.test(slug) || slug.length > 40) throw new Error('Identifiant invalide (lettres minuscules, chiffres et tirets, 40 caractères max)');
	const title = str(b.title);
	if (!title) throw new Error('Le titre est obligatoire');
	if (!Array.isArray(b.modules)) throw new Error('Ajoutez au moins un module');

	const modules: Module[] = b.modules.map((raw, mi) => {
		const m = (raw ?? {}) as Record<string, unknown>;
		const ms = str(m.slug).toLowerCase();
		const mw = `Module ${mi + 1}`;
		if (!SLUG_RE.test(ms)) throw new Error(`${mw} : identifiant invalide`);
		if (!str(m.title)) throw new Error(`${mw} : titre manquant`);
		const lessons = (Array.isArray(m.lessons) ? m.lessons : []).map((rl, li) => {
			const l = (rl ?? {}) as Record<string, unknown>;
			const lw = `${mw}, leçon ${li + 1}`;
			const ls = str(l.slug).toLowerCase();
			if (!SLUG_RE.test(ls)) throw new Error(`${lw} : identifiant invalide`);
			if (!str(l.title)) throw new Error(`${lw} : titre manquant`);
			if (!str(l.content)) throw new Error(`${lw} : contenu vide`);
			const minutes = Math.round(Number(l.minutes) || 10);
			const video = str(l.video);
			if (video && !/^[\w-]{6,20}$/.test(video)) throw new Error(`${lw} : identifiant vidéo YouTube invalide`);
			const ex = (l.exercise ?? null) as Record<string, unknown> | null;
			const lesson: Lesson = {
				slug: ls,
				title: str(l.title),
				summary: str(l.summary),
				minutes: Math.min(Math.max(minutes, 1), 240),
				content: String(l.content),
				quiz: parseQuestions(l.quiz, lw)
			};
			if (!lesson.quiz.length) throw new Error(`${lw} : ajoutez au moins une question de quiz`);
			if (video) lesson.video = video;
			if (ex && (str(ex.prompt) || str(ex.solution))) {
				if (!str(ex.prompt)) throw new Error(`${lw} : énoncé de l'exercice manquant`);
				lesson.exercise = { prompt: str(ex.prompt), solution: String(ex.solution ?? '') };
			}
			return lesson;
		});
		if (!lessons.length) throw new Error(`${mw} : ajoutez au moins une leçon`);
		uniq(lessons.map((l) => l.slug), `${mw} : leçon`);
		const quiz = parseQuestions(m.quiz, `${mw} (quiz final)`);
		return { slug: ms, title: str(m.title), summary: str(m.summary), lessons, ...(quiz.length ? { quiz } : {}) };
	});
	if (!modules.length) throw new Error('Ajoutez au moins un module');
	uniq(modules.map((m) => m.slug), 'Module');
	uniq(modules.flatMap((m) => m.lessons.map((l) => l.slug)), 'Leçon');

	const image = str(b.image);
	if (image && !/^(https:\/\/|\/)/.test(image)) throw new Error("L'image doit commencer par https:// ou /");

	return {
		slug,
		title,
		...(image ? { image } : {}),
		description: str(b.description),
		level: str(b.level),
		icon: str(b.icon) || 'fa-solid fa-graduation-cap',
		outcomes: (Array.isArray(b.outcomes) ? b.outcomes : String(b.outcomes ?? '').split('\n')).map(str).filter(Boolean),
		prerequisites: str(b.prerequisites),
		modules,
		published: b.published === true
	};
}

const strip = ({ _id, ...c }: StoredCourse & { _id?: string }) => c as StoredCourse;

export async function getStoredCourse(slug: string): Promise<StoredCourse | null> {
	const d = await (await col()).findOne({ _id: slug });
	return d ? strip(d) : null;
}

export interface CourseRow {
	slug: string; title: string; icon: string; published: boolean;
	modules: number; lessons: number; questions: number; minutes: number; updatedAt: string;
}
export async function listStoredCourses(onlyPublished = false): Promise<CourseRow[]> {
	const docs = await (await col()).find(onlyPublished ? { published: true } : {}).sort({ updatedAt: -1 }).toArray();
	return docs.map((c) => {
		const lessons = c.modules.flatMap((m) => m.lessons);
		return {
			slug: c.slug, title: c.title, icon: c.icon, published: !!c.published, modules: c.modules.length,
			lessons: lessons.length,
			questions: lessons.reduce((n, l) => n + l.quiz.length, 0) + c.modules.reduce((n, m) => n + (m.quiz?.length ?? 0), 0),
			minutes: lessons.reduce((n, l) => n + l.minutes, 0),
			updatedAt: c.updatedAt
		};
	});
}

export async function createCourse(body: unknown): Promise<StoredCourse> {
	const c = parseCourse(body);
	const now = new Date().toISOString();
	const doc: StoredCourse = { ...c, createdAt: now, updatedAt: now };
	try {
		await (await col()).insertOne({ ...doc, _id: c.slug });
	} catch (e) {
		if ((e as { code?: number }).code === 11000) throw new CourseSlugTaken('Cet identifiant est déjà utilisé');
		throw e;
	}
	return doc;
}

export async function updateCourse(slug: string, body: unknown): Promise<StoredCourse | null> {
	const c = parseCourse(body, slug);
	const r = await (await col()).findOneAndUpdate(
		{ _id: slug },
		{ $set: { ...c, updatedAt: new Date().toISOString() } },
		{ returnDocument: 'after' }
	);
	return r ? strip(r) : null;
}

export async function setCoursePublished(slug: string, published: boolean): Promise<boolean> {
	const r = await (await col()).updateOne({ _id: slug }, { $set: { published, updatedAt: new Date().toISOString() } });
	return r.matchedCount > 0;
}

export async function deleteCourse(slug: string): Promise<boolean> {
	return (await (await col()).deleteOne({ _id: slug })).deletedCount > 0;
}

/**
 * The learn site is prerendered: after a change, ask Vercel to rebuild it.
 * Set LEARN_DEPLOY_HOOK_URL (a Vercel Deploy Hook of the learn project) to enable it. Never throws.
 */
export async function triggerLearnRebuild(): Promise<boolean> {
	const url = process.env.LEARN_DEPLOY_HOOK_URL;
	if (!url) return false;
	try {
		return (await fetch(url, { method: 'POST', signal: AbortSignal.timeout(5000) })).ok;
	} catch {
		return false;
	}
}
