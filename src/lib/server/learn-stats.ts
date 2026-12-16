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

export interface StepStat {
	step: string;
	views: number;
	viewers: number;
	done: number;
	doners: number;
}
export interface CourseDetail {
	course: string;
	totals: { views: number; learners: number; stepsDone: number; shares: number; returning: number };
	steps: StepStat[];
	sharesByNetwork: Record<string, number>;
	daily: Array<{ day: string; learners: number; events: number }>;
	countries: Array<{ code: string; n: number }>;
	devices: Record<string, number>;
	langs: Record<string, number>;
}

const dayKey = (iso: string) => iso.slice(0, 10);

/** Per-lesson funnel and 30-day activity of one course. */
export async function getCourseDetail(course: string): Promise<CourseDetail> {
	const col = await getCollection<LearnEvent>(COLLECTIONS.LEARN_EVENTS);
	const since = new Date(Date.now() - 29 * 86400000);
	since.setUTCHours(0, 0, 0, 0);
	const sinceIso = since.toISOString();

	const events = await col
		.find({ course })
		.project<LearnEvent>({ _id: 0, vid: 1, type: 1, step: 1, network: 1, lang: 1, countryCode: 1, device: 1, createdAt: 1 })
		.toArray();

	const steps = new Map<string, { views: number; viewers: Set<string>; done: number; doners: Set<string> }>();
	const get = (s: string) => {
		let r = steps.get(s);
		if (!r) steps.set(s, (r = { views: 0, viewers: new Set(), done: 0, doners: new Set() }));
		return r;
	};
	const learners = new Set<string>();
	const daysPerLearner = new Map<string, Set<string>>();
	const sharesByNetwork: Record<string, number> = {};
	const countries = new Map<string, Set<string>>();
	const devices = new Map<string, Set<string>>();
	const langs = new Map<string, Set<string>>();
	const daily = new Map<string, { learners: Set<string>; events: number }>();
	let views = 0;
	let stepsDone = 0;
	let shares = 0;

	for (const e of events) {
		if (!e.vid) continue;
		const day = dayKey(e.createdAt);
		if (!daysPerLearner.has(e.vid)) daysPerLearner.set(e.vid, new Set());
		daysPerLearner.get(e.vid)!.add(day);
		if (e.type === 'course_view') views++;
		else if (e.type === 'share') {
			shares++;
			const n = e.network || 'other';
			sharesByNetwork[n] = (sharesByNetwork[n] ?? 0) + 1;
		} else {
			learners.add(e.vid);
			const s = get(e.step || '—');
			if (e.type === 'lesson_view') {
				s.views++;
				s.viewers.add(e.vid);
			} else {
				stepsDone++;
				s.done++;
				s.doners.add(e.vid);
			}
		}
		const add = (m: Map<string, Set<string>>, k?: string) => {
			if (!k) return;
			if (!m.has(k)) m.set(k, new Set());
			m.get(k)!.add(e.vid);
		};
		add(countries, e.countryCode);
		add(devices, e.device);
		add(langs, e.lang);
		if (e.createdAt >= sinceIso) {
			let d = daily.get(day);
			if (!d) daily.set(day, (d = { learners: new Set(), events: 0 }));
			d.learners.add(e.vid);
			d.events++;
		}
	}

	const series: CourseDetail['daily'] = [];
	for (let i = 0; i < 30; i++) {
		const day = new Date(since.getTime() + i * 86400000).toISOString().slice(0, 10);
		const d = daily.get(day);
		series.push({ day, learners: d?.learners.size ?? 0, events: d?.events ?? 0 });
	}
	const count = (m: Map<string, Set<string>>) => [...m].map(([k, v]) => [k, v.size] as const);

	return {
		course,
		totals: {
			views,
			learners: learners.size,
			stepsDone,
			shares,
			returning: [...daysPerLearner.values()].filter((d) => d.size >= 2).length
		},
		steps: [...steps]
			.map(([step, s]) => ({ step, views: s.views, viewers: s.viewers.size, done: s.done, doners: s.doners.size }))
			.sort((a, b) => b.viewers - a.viewers),
		sharesByNetwork,
		daily: series,
		countries: count(countries)
			.map(([code, n]) => ({ code, n }))
			.sort((a, b) => b.n - a.n)
			.slice(0, 10),
		devices: Object.fromEntries(count(devices)),
		langs: Object.fromEntries(count(langs))
	};
}

/** Right to erasure: removes every event of one anonymous learner. */
export async function deleteLearner(vid: string): Promise<number> {
	const col = await getCollection<LearnEvent>(COLLECTIONS.LEARN_EVENTS);
	return (await col.deleteMany({ vid })).deletedCount;
}
