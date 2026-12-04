import type { L } from './site';

export interface Category {
	id: string;
	icon: string;
	gradient: string;
	label: L;
	tags: string[];
}

/** Editorial categories: blog tags are grouped into a few clear topics. */
export const categories: Category[] = [
	{
		id: 'web',
		icon: 'fa-solid fa-code',
		gradient: 'from-indigo-500 to-purple-600',
		label: { en: 'Web development', fr: 'Développement web' },
		tags: ['Laravel', 'Node.js', 'Backend', 'Architecture', 'SvelteKit', 'Web Development', 'TypeScript', 'Programming', 'Best Practices', 'CSS', 'TailwindCSS', 'Design', 'Tutorial']
	},
	{
		id: 'elearning-ai',
		icon: 'fa-solid fa-graduation-cap',
		gradient: 'from-sky-500 to-cyan-600',
		label: { en: 'E-learning & AI', fr: 'E-learning & IA' },
		tags: ['E-learning', 'LMS', 'EdTech', 'Education', 'AI', 'Future', 'Technology']
	},
	{
		id: 'freelance',
		icon: 'fa-solid fa-handshake',
		gradient: 'from-emerald-500 to-teal-600',
		label: { en: 'Freelance & projects', fr: 'Freelance & projets' },
		tags: ['Freelance', 'Project Management', 'Hiring', 'Business']
	}
];

export function categoryOf(tags: string[]): Category {
	for (const c of categories) if (tags.some((t) => c.tags.includes(t))) return c;
	return categories[0];
}
