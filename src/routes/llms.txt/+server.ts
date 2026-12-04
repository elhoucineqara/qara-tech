import { SITE_URL } from '$lib/config';
import type { RequestHandler } from './$types';

export const prerender = true;

// llms.txt (https://llmstxt.org): a plain-language summary that AI assistants and
// answer engines can read to understand who the site is about and where to look.
export const GET: RequestHandler = () => {
	const body = `# El Houcine QARA — Full Stack Developer

> El Houcine QARA is a Full Stack Developer based in Morocco (Bouznika), building
> production web platforms with Laravel, React, SvelteKit, Node.js and TypeScript.
> He is available for freelance and full-time projects.

## Key facts

- Role: Full Stack Developer (Laravel, PHP, React, Svelte/SvelteKit, Node.js, TypeScript, MySQL, PostgreSQL, MongoDB, Docker)
- Location: Bouznika, Morocco — available for remote work
- Education: ENSET Mohammedia
- Languages: Arabic, French, English
- Notable projects: HARX (AI contact-center platform, https://harx.ai), Dar Al-Ilm (LMS, https://learn.qaranetwork.com)

## Pages

- [Home](${SITE_URL}/): overview, highlights and featured projects
- [About](${SITE_URL}/about): background and profile
- [Services](${SITE_URL}/services): what El Houcine QARA offers to clients
- [Projects](${SITE_URL}/projects): case studies of delivered platforms
- [Experience](${SITE_URL}/experience): professional experience
- [Skills](${SITE_URL}/skills): technical stack
- [Blog](${SITE_URL}/blog): articles on web development and AI
- [Contact](${SITE_URL}/contact): how to hire or reach him

## Profiles

- GitHub: https://github.com/elhoucineqara
- LinkedIn: https://www.linkedin.com/in/el-houcine-qara-927b07302/
`;

	return new Response(body, {
		headers: { 'Content-Type': 'text/plain; charset=utf-8' }
	});
};
