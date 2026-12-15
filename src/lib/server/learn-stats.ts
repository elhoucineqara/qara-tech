import { COLLECTIONS, getCollection } from '$lib/server/db-collections';

export type LearnEventType = 'course_view' | 'lesson_view' | 'step_done' | 'share';

export interface LearnEvent {
	vid: string;
	type: LearnEventType;
	course: string;
	step?: string;
	network?: string;
	lang?: string;
	countryCode: string;
	city?: string;
	region?: string;
	browser?: string;
	os?: string;
	device?: 'mobile' | 'tablet' | 'desktop';
	createdAt: string;
}

export const LEARN_TYPES: LearnEventType[] = ['course_view', 'lesson_view', 'step_done', 'share'];
export const SHARE_NETWORKS = ['whatsapp', 'facebook', 'x', 'linkedin', 'copy'];

export async function recordLearnEvent(e: LearnEvent): Promise<void> {
	await (await getCollection<LearnEvent>(COLLECTIONS.LEARN_EVENTS)).insertOne(e);
}

export interface CourseStat {
	course: string;
	views: number;
	shares: number;
	sharesByNetwork: Record<string, number>;
	learners: number;
	completions: number;
}
export interface LearnerStat {
	id: string;
	vid: string;
	countryCode: string;
	city: string;
	device: string;
	browser: string;
	os: string;
	lang: string;
	firstSeen: string;
	lastSeen: string;
	activeDays: number;
	events: number;
	lessonsViewed: number;
	shares: number;
	courses: Array<{ course: string; stepsDone: number; lessonsViewed: number }>;
	stepsDone: number;
}
export interface Breakdown {
	countries: Array<{ code: string; n: number }>;
	devices: Record<string, number>;
	browsers: Record<string, number>;
	systems: Record<string, number>;
	langs: Record<string, number>;
	activeToday: number;
	active7d: number;
	returning: number;
	avgLessons: number;
}
export interface LearnStats {
	totals: { learners: number; shares: number; stepsDone: number; courses: number };
	courses: CourseStat[];
	learners: LearnerStat[];
	breakdown: Breakdown;
}

export interface LearnerEvent {
	type: LearnEventType;
	course: string;
	step?: string;
	network?: string;
	lang?: string;
	createdAt: string;
}
export interface LearnerDetail {
	vid: string;
	events: LearnerEvent[];
	total: number;
}

/** Latest events of one anonymous learner (newest first), for the detail panel of the admin. */
export async function getLearnerDetail(vid: string, limit = 200): Promise<LearnerDetail> {
	const col = await getCollection<LearnEvent>(COLLECTIONS.LEARN_EVENTS);
	const [events, total] = await Promise.all([
		col
			.find({ vid })
			.sort({ createdAt: -1 })
			.limit(limit)
			.project<LearnerEvent>({ _id: 0, type: 1, course: 1, step: 1, network: 1, lang: 1, createdAt: 1 })
			.toArray(),
		col.countDocuments({ vid })
	]);
	return { vid, events, total };
}

export async function getLearnStats(limit = 500): Promise<LearnStats> {
	const col = await getCollection<LearnEvent>(COLLECTIONS.LEARN_EVENTS);

	const [perCourse, shares, perLearner] = await Promise.all([
		col
			.aggregate<{ _id: string; views: number; learners: string[]; completions: number }>([
				{
					$group: {
						_id: '$course',
						views: { $sum: { $cond: [{ $eq: ['$type', 'course_view'] }, 1, 0] } },
						learners: { $addToSet: { $cond: [{ $in: ['$type', ['lesson_view', 'step_done']] }, '$vid', '$$REMOVE'] } },
						completions: { $sum: { $cond: [{ $eq: ['$type', 'step_done'] }, 1, 0] } }
					}
				}
			])
			.toArray(),
		col
			.aggregate<{ _id: { course: string; network: string }; n: number }>([
				{ $match: { type: 'share' } },
				{ $group: { _id: { course: '$course', network: { $ifNull: ['$network', 'other'] } }, n: { $sum: 1 } } }
			])
			.toArray(),
		col
			.aggregate<{
				_id: string;
				countryCode: string;
				lang: string;
				firstSeen: string;
				lastSeen: string;
				city: string | null;
				device: string | null;
				browser: string | null;
				os: string | null;
				events: number;
				shares: number;
				days: string[];
				lessons: Array<{ course: string; step: string }>;
				done: Array<{ course: string; step: string }>;
				viewed: string[];
			}>([
				{ $sort: { createdAt: 1 } },
				{
					$group: {
						_id: '$vid',
						countryCode: { $last: '$countryCode' },
						lang: { $last: '$lang' },
						firstSeen: { $first: '$createdAt' },
						lastSeen: { $last: '$createdAt' },
						city: { $last: '$city' },
						device: { $last: '$device' },
						browser: { $last: '$browser' },
						os: { $last: '$os' },
						events: { $sum: 1 },
						shares: { $sum: { $cond: [{ $eq: ['$type', 'share'] }, 1, 0] } },
						days: { $addToSet: { $substrBytes: ['$createdAt', 0, 10] } },
						lessons: { $addToSet: { $cond: [{ $eq: ['$type', 'lesson_view'] }, { course: '$course', step: '$step' }, '$$REMOVE'] } },
						done: { $addToSet: { $cond: [{ $eq: ['$type', 'step_done'] }, { course: '$course', step: '$step' }, '$$REMOVE'] } },
						viewed: { $addToSet: { $cond: [{ $in: ['$type', ['lesson_view', 'step_done']] }, '$course', '$$REMOVE'] } }
					}
				},
				{ $sort: { lastSeen: -1 } },
				{ $limit: limit }
			])
			.toArray()
	]);

	const byNet = new Map<string, Record<string, number>>();
	for (const s of shares) {
		const m = byNet.get(s._id.course) ?? {};
		m[s._id.network] = s.n;
		byNet.set(s._id.course, m);
	}

	const courses: CourseStat[] = perCourse
		.map((c) => {
			const nets = byNet.get(c._id) ?? {};
			return {
				course: c._id,
				views: c.views,
				shares: Object.values(nets).reduce((a, b) => a + b, 0),
				sharesByNetwork: nets,
				learners: c.learners.length,
				completions: c.completions
			};
		})
		.concat(
			[...byNet.entries()]
				.filter(([course]) => !perCourse.some((c) => c._id === course))
				.map(([course, nets]) => ({
					course,
					views: 0,
					shares: Object.values(nets).reduce((a, b) => a + b, 0),
					sharesByNetwork: nets,
					learners: 0,
					completions: 0
				}))
		)
		.sort((a, b) => b.learners - a.learners || b.shares - a.shares);

	const learners: LearnerStat[] = perLearner
		.filter((l) => l.viewed.length > 0 || l.done.length > 0)
		.map((l) => {
			const doneBy = new Map<string, Set<string>>();
			for (const d of l.done) {
				const set = doneBy.get(d.course) ?? new Set<string>();
				set.add(d.step);
				doneBy.set(d.course, set);
			}
			const lessonsBy = new Map<string, number>();
			for (const x of l.lessons) lessonsBy.set(x.course, (lessonsBy.get(x.course) ?? 0) + 1);
			const names = new Set([...l.viewed, ...doneBy.keys()]);
			return {
				id: l._id.slice(0, 8),
				vid: l._id,
				countryCode: l.countryCode,
				city: l.city ?? '',
				device: l.device ?? '',
				browser: l.browser ?? '',
				os: l.os ?? '',
				lang: l.lang ?? '',
				firstSeen: l.firstSeen,
				lastSeen: l.lastSeen,
				activeDays: l.days.length,
				events: l.events,
				lessonsViewed: l.lessons.length,
				shares: l.shares,
				courses: [...names].map((course) => ({
					course,
					stepsDone: doneBy.get(course)?.size ?? 0,
					lessonsViewed: lessonsBy.get(course) ?? 0
				})),
				stepsDone: [...doneBy.values()].reduce((a, s) => a + s.size, 0)
			};
		});

	const count = <T>(items: T[], key: (x: T) => string) => {
		const out: Record<string, number> = {};
		for (const i of items) {
			const k = key(i) || 'Inconnu';
			out[k] = (out[k] ?? 0) + 1;
		}
		return out;
	};
	const dayMs = 86_400_000;
	const now = Date.now();
	const countries = Object.entries(count(learners, (l) => l.countryCode))
		.map(([code, n]) => ({ code, n }))
		.sort((a, b) => b.n - a.n);
	const breakdown: Breakdown = {
		countries,
		devices: count(learners, (l) => l.device),
		browsers: count(learners, (l) => l.browser),
		systems: count(learners, (l) => l.os),
		langs: count(learners, (l) => l.lang),
		activeToday: learners.filter((l) => now - Date.parse(l.lastSeen) < dayMs).length,
		active7d: learners.filter((l) => now - Date.parse(l.lastSeen) < 7 * dayMs).length,
		returning: learners.filter((l) => l.activeDays > 1).length,
		avgLessons: learners.length
			? Math.round((learners.reduce((a, l) => a + l.lessonsViewed, 0) / learners.length) * 10) / 10
			: 0
	};

	return {
		totals: {
			learners: learners.length,
			shares: courses.reduce((a, c) => a + c.shares, 0),
			stepsDone: courses.reduce((a, c) => a + c.completions, 0),
			courses: courses.length
		},
		courses,
		learners,
		breakdown
	};
}
