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
	countryCode: string;
	lang: string;
	firstSeen: string;
	lastSeen: string;
	courses: Array<{ course: string; stepsDone: number }>;
	stepsDone: number;
}
export interface LearnStats {
	totals: { learners: number; shares: number; stepsDone: number; courses: number };
	courses: CourseStat[];
	learners: LearnerStat[];
}

export async function getLearnStats(limit = 100): Promise<LearnStats> {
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
				done: Array<{ course: string; step: string }>;
				viewed: string[];
			}>([
				{ $match: { type: { $ne: 'share' } } },
				{ $sort: { createdAt: 1 } },
				{
					$group: {
						_id: '$vid',
						countryCode: { $last: '$countryCode' },
						lang: { $last: '$lang' },
						firstSeen: { $first: '$createdAt' },
						lastSeen: { $last: '$createdAt' },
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
			const names = new Set([...l.viewed, ...doneBy.keys()]);
			return {
				id: l._id.slice(0, 8),
				countryCode: l.countryCode,
				lang: l.lang ?? '',
				firstSeen: l.firstSeen,
				lastSeen: l.lastSeen,
				courses: [...names].map((course) => ({ course, stepsDone: doneBy.get(course)?.size ?? 0 })),
				stepsDone: [...doneBy.values()].reduce((a, s) => a + s.size, 0)
			};
		});

	return {
		totals: {
			learners: learners.length,
			shares: courses.reduce((a, c) => a + c.shares, 0),
			stepsDone: courses.reduce((a, c) => a + c.completions, 0),
			courses: courses.length
		},
		courses,
		learners
	};
}
