import { SITE_URL, BLOG_URL, LEARN_URL, SHOP_URL } from '$lib/config';
import type { RequestHandler } from './$types';

export const prerender = true;

// llms.txt (https://llmstxt.org): a plain-language summary that AI assistants and
// answer engines can read to understand who the site is about and where to look.
export const GET: RequestHandler = () => {
	const body = `# El Houcine QARA - IT services and custom software

> El Houcine QARA offers IT services: custom web applications, e-learning (LMS)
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

- Name: El Houcine QARA, web developer (remote work)
- Current role: web developer since February 2024
- Education: Master's in Digital Transformation of Educational Processes and Skills Engineering, ENSET Mohammedia (2025-2026); professional bachelor's in Computer Systems Engineering and Web Technologies, EST Sidi Bennour (2023-2024); specialised technician diploma, Web Full Stack, ISTA Taourirt (2021-2023); fundamental bachelor's in Physical Sciences, Electronics (2019-2020); baccalaureate in Physical Sciences (2016)
- Languages: Arabic, French, English
- Notable projects: HARX (AI contact-center platform, https://harx.ai), Dar Al-Ilm (LMS, https://learn.qaranetwork.com)

## Pages

- [Home](${SITE_URL}/): IT services overview, process, recent work and FAQ
- [About](${SITE_URL}/about): the developer, services offered to clients, delivered projects, experience, skills and education
- [Courses](${LEARN_URL}): free programming courses with quizzes, and PowerPoint courses to download
- [Shop](${SHOP_URL}): digital services at fixed prices (logo, website, mobile app, UI/UX, systems, automation, hosting)
- [Blog](${BLOG_URL}): articles on web development and AI
- [Contact](${SITE_URL}/contact): how to hire or reach him

## Profiles

- GitHub: https://github.com/elhoucineqara
- LinkedIn: https://www.linkedin.com/in/el-houcine-qara-927b07302/
`;

	return new Response(body, {
		headers: { 'Content-Type': 'text/plain; charset=utf-8' }
	});
};
