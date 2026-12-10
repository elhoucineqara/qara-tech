import { SITE_URL } from '$lib/config';
import { about, services, work } from '$lib/content/site';
import { jsonResponse, type Item } from '$lib/search';
import type { RequestHandler } from './$types';

// Read by every site of the family (search box), so it must answer other origins.
export const GET: RequestHandler = ({ url }) => {
	const lang = url.searchParams.get('lang') === 'en' ? 'en' : 'fr';
	const fr = lang === 'fr';
	const skills = about.skills.flatMap((g) => g.items).join(' ');
	const items: Item[] = [
		{ site: 'main', kind: 'page', title: fr ? 'Accueil' : 'Home', sub: 'El Houcine QARA', href: SITE_URL + '/', top: true },
		{
			site: 'main',
			kind: 'page',
			title: fr ? 'À propos' : 'About',
			sub: fr ? 'Parcours, compétences, expérience et formation' : 'Background, skills, experience and education',
			text: `${about.intro[lang]} ${about.current[lang]} ${skills}`,
			href: SITE_URL + '/about',
			top: true
		},
		{ site: 'main', kind: 'page', title: 'Contact', sub: fr ? 'Parlons de votre projet' : 'Let’s talk about your project', href: SITE_URL + '/contact', top: true },
		{ site: 'main', kind: 'page', title: fr ? 'Confidentialité' : 'Privacy', sub: fr ? 'Cookies et données personnelles' : 'Cookies and personal data', href: SITE_URL + '/privacy' },
		...services.map((s, i) => ({
			site: 'main' as const,
			kind: 'service' as const,
			title: s.title[lang],
			sub: s.tagline[lang],
			text: `${s.description[lang]} ${s.tech.join(' ')} ${s.deliverables[lang].join(' ')}`,
			href: `${SITE_URL}/services/${s.slug}`,
			top: i < 3
		})),
		...work.map((w) => ({ site: 'main' as const, kind: 'project' as const, title: w.title, sub: w.text[lang], text: w.tags.join(' '), href: w.url }))
	];
	return jsonResponse(items, 3600);
};
