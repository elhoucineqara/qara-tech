import { SITE_URL } from '$lib/config';
import type { RequestHandler } from './$types';

export const prerender = true;

// llms.txt (https://llmstxt.org): a plain-language summary that AI assistants and
// answer engines can read to understand who the site is about and where to look.
export const GET: RequestHandler = () => {
	const body = `# El Houcine QARA — IT services and custom software

> El Houcine QARA offers IT services from Morocco: custom web applications, e-learning (LMS)
> platforms, CRM and call-center integrations, AI automation, e-commerce websites, mobile apps
> and software maintenance. Work is done remotely in English, French and Arabic, with fixed-price quotes.

## Services

- Custom web applications (Laravel, Node.js, SvelteKit, React)
- E-learning and LMS platforms
- CRM and call-center platforms (Zoho CRM, Google APIs)
- AI integration and automation (OpenAI)
- E-commerce and business websites
- Mobile applications (Ionic + React, Android)
- Maintenance, audit and performance

## About the developer

- Name: El Houcine QARA, full stack developer, Bouznika, Morocco (remote work)
- Current role: web developer at I-ETERIA since February 2024
- Education: professional bachelor's in computer systems engineering and web technologies (EST Sidi Bennour); specialised technician diploma, Web Full Stack (ISTA / OFPPT); Master's in Digital Transformation in progress
- Languages: Arabic, French, English
- Notable projects: HARX (AI contact-center platform, https://harx.ai), Dar Al-Ilm (LMS, https://learn.qaranetwork.com)

## Pages

- [Home](${SITE_URL}/): IT services overview, process, recent work and FAQ
- [About](${SITE_URL}/about): about the developer: background, experience, skills and education
- [Services](${SITE_URL}/services): what El Houcine QARA offers to clients
- [Projects](${SITE_URL}/projects): case studies of delivered platforms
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
