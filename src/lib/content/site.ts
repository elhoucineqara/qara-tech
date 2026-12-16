/**
 * Bilingual (EN/FR) content of the site. Kept in one place so that pages are
 * rendered on the server with real text (visible to Google) and so the copy is
 * easy to edit without touching the layout.
 */
export type L = { en: string; fr: string };
export type LList = { en: string[]; fr: string[] };

export interface Service {
	slug: string;
	icon: string;
	gradient: string;
	title: L;
	tagline: L;
	description: L;
	deliverables: LList;
	tech: string[];
	idealFor: L;
}

export const services: Service[] = [
	{
		slug: 'custom-web-applications',
		icon: 'fa-solid fa-code',
		gradient: 'from-blue-500 to-blue-500',
		title: { en: 'Custom web applications', fr: 'Applications web sur mesure' },
		tagline: {
			en: 'Back-offices, client portals and business platforms built around your process.',
			fr: 'Back-offices, portails clients et plateformes métier construits autour de votre activité.'
		},
		description: {
			en: 'When spreadsheets and off-the-shelf tools stop fitting the way your company works, a custom web application removes the manual work. I design and build the full product: database, secure back-end, and a fast, clear interface. You get a maintainable codebase you own, documented so another developer can take over at any time.',
			fr: "Quand les tableurs et les outils génériques ne collent plus à votre façon de travailler, une application web sur mesure supprime le travail manuel. Je conçois et développe le produit complet : base de données, back-end sécurisé et interface rapide et claire. Vous obtenez un code maintenable dont vous êtes propriétaire, documenté pour qu'un autre développeur puisse reprendre à tout moment."
		},
		deliverables: {
			en: [
				'Requirements workshop and a written scope',
				'Database design and secure API',
				'Role-based access, authentication and audit trail',
				'Responsive interface, tested on mobile and desktop',
				'Deployment, documentation and handover'
			],
			fr: [
				'Atelier de cadrage et périmètre écrit',
				'Conception de la base de données et API sécurisée',
				'Gestion des rôles, authentification et historique des actions',
				'Interface responsive testée sur mobile et ordinateur',
				'Mise en ligne, documentation et transmission'
			]
		},
		tech: ['Laravel', 'Node.js', 'SvelteKit', 'React', 'MySQL', 'MongoDB'],
		idealFor: {
			en: 'Companies replacing spreadsheets, internal tools or legacy software.',
			fr: 'Entreprises qui remplacent des tableurs, des outils internes ou un logiciel vieillissant.'
		}
	},
	{
		slug: 'elearning-lms-platforms',
		icon: 'fa-solid fa-graduation-cap',
		gradient: 'from-blue-500 to-blue-500',
		title: { en: 'E-learning and LMS platforms', fr: 'Plateformes e-learning et LMS' },
		tagline: {
			en: 'Online course platforms with learners, trainers, progress tracking and certificates.',
			fr: "Plateformes de cours en ligne avec apprenants, formateurs, suivi de progression et certificats."
		},
		description: {
			en: 'Training organisations, schools and companies need more than a video library. I build learning platforms with course management, enrolment, quizzes, progress tracking, multilingual interfaces and administrator dashboards. The Dar Al-Ilm LMS, built with SvelteKit and Laravel, is a live example of this work.',
			fr: "Organismes de formation, écoles et entreprises ont besoin de plus qu'une bibliothèque de vidéos. Je développe des plateformes d'apprentissage avec gestion des cours, inscriptions, quiz, suivi de progression, interfaces multilingues et tableaux de bord administrateur. Le LMS Dar Al-Ilm, réalisé avec SvelteKit et Laravel, en est un exemple en ligne."
		},
		deliverables: {
			en: [
				'Courses, modules, lessons and quizzes',
				'Learner, trainer and admin roles',
				'Progress tracking and reporting',
				'Multilingual interface (e.g. Arabic, French, English)',
				'Payment and certificate options on request'
			],
			fr: [
				'Cours, modules, leçons et quiz',
				'Rôles apprenant, formateur et administrateur',
				'Suivi de progression et rapports',
				'Interface multilingue (ex. arabe, français, anglais)',
				'Paiement et certificats sur demande'
			]
		},
		tech: ['SvelteKit', 'Laravel', 'MySQL', 'i18n'],
		idealFor: {
			en: 'Training centres, schools, coaches and companies running internal academies.',
			fr: "Centres de formation, écoles, coachs et entreprises qui gèrent une académie interne."
		}
	},
	{
		slug: 'crm-call-center-integrations',
		icon: 'fa-solid fa-headset',
		gradient: 'from-blue-500 to-blue-500',
		title: { en: 'CRM and call-center platforms', fr: 'CRM et plateformes de centres d’appels' },
		tagline: {
			en: 'Connect your CRM, telephony and reporting so agents and managers work from one source of truth.',
			fr: 'Reliez votre CRM, votre téléphonie et vos rapports pour travailler à partir d’une seule source de vérité.'
		},
		description: {
			en: 'Contact centres lose time when data lives in several tools. I develop platforms and integrations that connect Zoho CRM, Google services and telephony, automate repetitive steps and give managers real-time reporting. I work on this daily on enterprise platforms such as HARX.',
			fr: "Les centres de contact perdent du temps quand les données sont dispersées entre plusieurs outils. Je développe des plateformes et des intégrations qui relient Zoho CRM, les services Google et la téléphonie, automatisent les tâches répétitives et donnent aux managers des rapports en temps réel. Je travaille sur ce sujet au quotidien sur des plateformes d'entreprise comme HARX."
		},
		deliverables: {
			en: [
				'Zoho CRM and Google API integrations',
				'Agent and manager dashboards',
				'Automated workflows and notifications',
				'Call and activity reporting',
				'Secure data synchronisation between tools'
			],
			fr: [
				'Intégrations Zoho CRM et API Google',
				'Tableaux de bord agents et managers',
				'Workflows automatisés et notifications',
				"Rapports d'appels et d'activité",
				'Synchronisation sécurisée des données entre outils'
			]
		},
		tech: ['Zoho CRM', 'Google APIs', 'Node.js', 'Laravel', 'WebRTC'],
		idealFor: {
			en: 'Call centres, sales teams and service companies using several disconnected tools.',
			fr: 'Centres d’appels, équipes commerciales et sociétés de services qui utilisent plusieurs outils non reliés.'
		}
	},
	{
		slug: 'ai-integration-automation',
		icon: 'fa-solid fa-brain',
		gradient: 'from-blue-500 to-blue-500',
		title: { en: 'AI integration and automation', fr: 'Intégration d’IA et automatisation' },
		tagline: {
			en: 'Practical AI features and automations that save hours of repetitive work.',
			fr: "Des fonctions d'IA et des automatisations concrètes qui économisent des heures de travail répétitif."
		},
		description: {
			en: 'AI is useful when it solves a specific task: summarising documents, classifying requests, drafting replies, extracting data or answering customer questions. I integrate OpenAI and other APIs into your existing software with clear limits, human review where it matters, and costs you can predict.',
			fr: "L'IA est utile quand elle résout une tâche précise : résumer des documents, classer des demandes, rédiger des réponses, extraire des données ou répondre aux clients. J'intègre OpenAI et d'autres API dans votre logiciel existant, avec des limites claires, une validation humaine là où c'est nécessaire et des coûts prévisibles."
		},
		deliverables: {
			en: [
				'Use-case selection and feasibility check',
				'OpenAI / LLM integration in your application',
				'Automations connecting your tools and data',
				'Prompt design, testing and cost control',
				'Monitoring and improvement after launch'
			],
			fr: [
				"Choix du cas d'usage et étude de faisabilité",
				"Intégration d'OpenAI / LLM dans votre application",
				'Automatisations reliant vos outils et vos données',
				'Conception des prompts, tests et maîtrise des coûts',
				'Suivi et amélioration après la mise en ligne'
			]
		},
		tech: ['OpenAI', 'Node.js', 'Python', 'REST APIs'],
		idealFor: {
			en: 'Teams that want to automate support, documents or data entry without rebuilding their software.',
			fr: 'Équipes qui veulent automatiser le support, les documents ou la saisie sans reconstruire leur logiciel.'
		}
	},
	{
		slug: 'ecommerce-business-websites',
		icon: 'fa-solid fa-cart-shopping',
		gradient: 'from-blue-500 to-blue-500',
		title: { en: 'E-commerce and business websites', fr: 'Sites e-commerce et sites vitrines' },
		tagline: {
			en: 'Fast, search-friendly websites and online shops that turn visitors into customers.',
			fr: 'Sites rapides, bien référencés et boutiques en ligne qui transforment les visiteurs en clients.'
		},
		description: {
			en: 'A website should load fast, be found on Google and make it easy to contact you or buy. I build showcase sites and online shops with clean design, SEO fundamentals built in (titles, structured data, sitemap), analytics and an admin area you can manage yourself.',
			fr: "Un site doit se charger vite, être trouvé sur Google et faciliter le contact ou l'achat. Je réalise des sites vitrines et des boutiques en ligne au design soigné, avec les bases du référencement intégrées (titres, données structurées, sitemap), des statistiques et un espace d'administration que vous gérez vous-même."
		},
		deliverables: {
			en: [
				'Responsive design in your brand colours',
				'SEO foundations and Google Search Console setup',
				'Product catalogue, cart and order management for shops',
				'Contact forms and analytics',
				'Training so you can update content yourself'
			],
			fr: [
				'Design responsive à vos couleurs',
				'Bases SEO et configuration de Google Search Console',
				'Catalogue produits, panier et gestion des commandes pour les boutiques',
				'Formulaires de contact et statistiques',
				'Prise en main pour mettre à jour le contenu vous-même'
			]
		},
		tech: ['SvelteKit', 'React', 'Laravel', 'MongoDB', 'TailwindCSS'],
		idealFor: {
			en: 'Small businesses, shops and professionals who need a credible online presence.',
			fr: 'Petites entreprises, commerçants et professionnels qui ont besoin d’une présence en ligne crédible.'
		}
	},
	{
		slug: 'mobile-applications',
		icon: 'fa-solid fa-mobile-screen',
		gradient: 'from-blue-500 to-blue-500',
		title: { en: 'Mobile applications', fr: 'Applications mobiles' },
		tagline: {
			en: 'Android and cross-platform apps connected to your back-end.',
			fr: 'Applications Android et multiplateformes connectées à votre back-end.'
		},
		description: {
			en: 'I build mobile apps for Android and cross-platform apps with Ionic and React that share a single codebase. Apps connect to a secure API, work well on slow networks and are prepared for publication on the stores.',
			fr: "Je développe des applications Android et des applications multiplateformes avec Ionic et React qui partagent un seul code. Les applications se connectent à une API sécurisée, fonctionnent bien avec une connexion lente et sont préparées pour la publication sur les stores."
		},
		deliverables: {
			en: [
				'UX design and clickable prototype (Figma)',
				'Android / Ionic + React application',
				'Secure API and push notifications',
				'Testing on real devices',
				'Help with store publication'
			],
			fr: [
				'Conception UX et prototype cliquable (Figma)',
				'Application Android / Ionic + React',
				'API sécurisée et notifications push',
				'Tests sur appareils réels',
				'Aide à la publication sur les stores'
			]
		},
		tech: ['Ionic', 'React', 'Android Studio', 'REST APIs'],
		idealFor: {
			en: 'Businesses that want a companion app for their customers or field teams.',
			fr: "Entreprises qui veulent une application pour leurs clients ou leurs équipes terrain."
		}
	},
	{
		slug: 'maintenance-audit-performance',
		icon: 'fa-solid fa-screwdriver-wrench',
		gradient: 'from-slate-500 to-slate-700',
		title: { en: 'Maintenance, audit and performance', fr: 'Maintenance, audit et performance' },
		tagline: {
			en: 'Take over, secure and speed up an existing application.',
			fr: 'Reprise, sécurisation et optimisation d’une application existante.'
		},
		description: {
			en: 'Already have software that is slow, fragile or abandoned by its previous developer? I audit the code, database and hosting, fix security issues, optimise slow queries and set up monitoring and backups. You receive a clear report of what was found and what was done.',
			fr: "Vous avez un logiciel lent, fragile ou abandonné par son précédent développeur ? J'audite le code, la base de données et l'hébergement, corrige les failles de sécurité, optimise les requêtes lentes et mets en place surveillance et sauvegardes. Vous recevez un rapport clair de ce qui a été trouvé et corrigé."
		},
		deliverables: {
			en: [
				'Code, database and security audit',
				'Query and page-speed optimisation',
				'Bug fixing and dependency updates',
				'Backups and monitoring',
				'Monthly maintenance plan (optional)'
			],
			fr: [
				'Audit du code, de la base de données et de la sécurité',
				'Optimisation des requêtes et de la vitesse des pages',
				'Correction de bugs et mise à jour des dépendances',
				'Sauvegardes et surveillance',
				'Forfait de maintenance mensuel (optionnel)'
			]
		},
		tech: ['Laravel', 'Node.js', 'MySQL', 'MongoDB', 'Git'],
		idealFor: {
			en: 'Companies running software that nobody maintains anymore.',
			fr: "Entreprises dont le logiciel n'est plus maintenu par personne."
		}
	}
];

export const process: { title: L; text: L }[] = [
	{
		title: { en: 'Free discovery call', fr: 'Échange de découverte gratuit' },
		text: {
			en: 'You explain your goal and constraints. I ask questions, then send a written summary of what is needed.',
			fr: "Vous expliquez votre objectif et vos contraintes. Je pose des questions, puis j'envoie un résumé écrit du besoin."
		}
	},
	{
		title: { en: 'Clear proposal', fr: 'Proposition claire' },
		text: {
			en: 'Scope, timeline and price are written down before any work starts. No surprises.',
			fr: 'Périmètre, délai et prix sont écrits avant le début du travail. Pas de surprise.'
		}
	},
	{
		title: { en: 'Build in short iterations', fr: 'Développement par itérations courtes' },
		text: {
			en: 'You see working versions regularly and can give feedback while it is still cheap to change.',
			fr: 'Vous voyez régulièrement des versions fonctionnelles et pouvez donner votre avis quand le changement coûte peu.'
		}
	},
	{
		title: { en: 'Launch and support', fr: 'Mise en ligne et suivi' },
		text: {
			en: 'Deployment, documentation, training and a support period after launch.',
			fr: 'Déploiement, documentation, formation et période de support après la mise en ligne.'
		}
	}
];

export const why: { icon: string; title: L; text: L }[] = [
	{
		icon: 'fa-solid fa-comments',
		title: { en: 'Direct communication', fr: 'Communication directe' },
		text: {
			en: 'You talk to the person who writes the code, in English, French or Arabic.',
			fr: 'Vous parlez directement à la personne qui écrit le code, en français, anglais ou arabe.'
		}
	},
	{
		icon: 'fa-solid fa-shield-halved',
		title: { en: 'Secure by default', fr: 'Sécurisé par défaut' },
		text: {
			en: 'Authentication, validation and access control are part of every project, not an extra.',
			fr: "Authentification, validation et contrôle d'accès font partie de chaque projet, pas d'une option."
		}
	},
	{
		icon: 'fa-solid fa-file-contract',
		title: { en: 'You own the code', fr: 'Le code vous appartient' },
		text: {
			en: 'Source code, documentation and hosting accounts are handed over to you.',
			fr: "Code source, documentation et comptes d'hébergement vous sont transmis."
		}
	},
	{
		icon: 'fa-solid fa-earth-africa',
		title: { en: 'Competitive rates', fr: 'Tarifs compétitifs' },
		text: {
			en: 'Working remotely with clients in Europe, the Middle East and Africa.',
			fr: 'Je travaille à distance avec des clients en Europe, au Moyen-Orient et en Afrique.'
		}
	}
];

export const faq: { q: L; a: L }[] = [
	{
		q: { en: 'How much does a custom web application cost?', fr: 'Combien coûte une application web sur mesure ?' },
		a: {
			en: 'It depends on scope. A simple business website takes days; a platform with accounts, payments and dashboards takes weeks or months. After a free discovery call I send a written quote with a fixed scope, so you know the price before work starts.',
			fr: "Cela dépend du périmètre. Un site vitrine prend quelques jours ; une plateforme avec comptes, paiements et tableaux de bord prend des semaines ou des mois. Après un échange de découverte gratuit, j'envoie un devis écrit avec un périmètre fixe : vous connaissez le prix avant le début du travail."
		}
	},
	{
		q: { en: 'How long does a project take?', fr: 'Combien de temps dure un projet ?' },
		a: {
			en: 'Most websites are delivered in 1 to 3 weeks and most business applications in 4 to 12 weeks. You receive a timeline in the proposal and see working versions along the way.',
			fr: "La plupart des sites sont livrés en 1 à 3 semaines et la plupart des applications métier en 4 à 12 semaines. Vous recevez un calendrier dans la proposition et voyez des versions fonctionnelles tout au long du projet."
		}
	},
	{
		q: { en: 'Which technologies do you use?', fr: 'Quelles technologies utilisez-vous ?' },
		a: {
			en: 'Laravel and Node.js on the back-end, SvelteKit, React and TailwindCSS on the front-end, MySQL and MongoDB for data, and OpenAI or Google APIs when AI or integrations are needed. I recommend the simplest stack that fits your project and your team.',
			fr: "Laravel et Node.js pour le back-end, SvelteKit, React et TailwindCSS pour le front-end, MySQL et MongoDB pour les données, et OpenAI ou les API Google quand l'IA ou des intégrations sont nécessaires. Je recommande la pile la plus simple adaptée à votre projet et à votre équipe."
		}
	},
	{
		q: { en: 'Do you work with international clients?', fr: 'Travaillez-vous avec des clients internationaux ?' },
		a: {
			en: 'Yes. I work remotely in English, French and Arabic, with clients in Europe, the Middle East and Africa. Communication happens by video call, email or WhatsApp, whichever you prefer.',
			fr: "Oui. Je travaille à distance en français, anglais et arabe, avec des clients en Europe, au Moyen-Orient et en Afrique. Les échanges se font par visio, e-mail ou WhatsApp, selon votre préférence."
		}
	},
	{
		q: { en: 'Do you provide support after delivery?', fr: 'Assurez-vous un suivi après la livraison ?' },
		a: {
			en: 'Yes. Every project includes a support period for bug fixes, and I offer monthly maintenance plans for updates, backups, monitoring and small improvements.',
			fr: "Oui. Chaque projet inclut une période de support pour les corrections, et je propose des forfaits de maintenance mensuels pour les mises à jour, sauvegardes, surveillance et petites évolutions."
		}
	},
	{
		q: { en: 'Can you take over an existing project?', fr: 'Pouvez-vous reprendre un projet existant ?' },
		a: {
			en: 'Yes. I start with an audit of the code, database and hosting, then give you a clear report and a plan to fix, secure and improve it.',
			fr: "Oui. Je commence par un audit du code, de la base de données et de l'hébergement, puis je vous remets un rapport clair et un plan pour corriger, sécuriser et améliorer le projet."
		}
	}
];

export const about = {
	title: { en: 'About me', fr: 'À propos de moi' } as L,
	intro: {
		en: 'I am El Houcine QARA. I build systems, AI solutions and web applications, I maintain them, and much more.',
		fr: "Je suis El Houcine QARA. Je conçois des systèmes, des solutions d'IA et des applications web, j'assure leur maintenance, et bien plus."
	} as L,
	current: {
		en: 'Since February 2024 I have been building IT systems with Laravel, React, Svelte, Node.js, MySQL, MongoDB, OpenAI, Google APIs and Zoho CRM. I hold a Master’s degree (2026) in Digital Transformation of Educational Processes and Skills Engineering from ENSET Mohammedia.',
		fr: "Depuis février 2024, je construis des systèmes informatiques avec Laravel, React, Svelte, Node.js, MySQL, MongoDB, OpenAI, les API Google et Zoho CRM. Je suis lauréat (2026) d'un Master en Transformation Numérique des Processus Éducatifs et Ingénierie des Compétences à l'ENSET Mohammedia."
	} as L,
	languages: { en: 'Arabic · French · English', fr: 'Arabe · Français · Anglais' } as L,
	skills: [
		{ group: { en: 'Back-end', fr: 'Back-end' }, items: ['Laravel', 'Node.js', 'PHP', 'Python', 'Java'] },
		{ group: { en: 'Front-end', fr: 'Front-end' }, items: ['SvelteKit', 'React', 'Angular', 'TypeScript', 'TailwindCSS'] },
		{ group: { en: 'Data', fr: 'Données' }, items: ['MySQL', 'MongoDB', 'Oracle'] },
		{ group: { en: 'Mobile', fr: 'Mobile' }, items: ['Ionic + React', 'Android Studio'] },
		{ group: { en: 'AI & automation', fr: 'IA et automatisation' }, items: ['OpenAI API', 'AI agents (agentic)', 'Prompt engineering', 'Sentiment analysis', 'AI automation'] },
		{ group: { en: 'Integrations & real time', fr: 'Intégrations et temps réel' }, items: ['Zoho CRM', 'Google APIs', 'WebRTC', 'VoIP', 'WebSockets'] },
		{ group: { en: 'E-learning & digital pedagogy', fr: 'E-learning et pédagogie digitale' }, items: ['Adobe Captivate', 'SCORM 1.2 / 2004', 'LMS (Moodle)', 'Learning path design'] },
		{ group: { en: 'Tools & method', fr: 'Outils et méthode' }, items: ['Git / GitLab', 'JIRA', 'Figma', 'Scrum', 'UML'] }
	] as { group: L; items: string[] }[]
};

/** Short pick: the shipped work shown on the home page. */
export const work: {
	title: string;
	url: string;
	image: string;
	embed?: boolean;
	tags: string[];
	text: L;
}[] = [
	{
		title: 'HARX',
		url: 'http://harx.ai/',
		image: '/images/HARX.png',
		tags: ['React', 'Node.js', 'WebRTC', 'AI'],
		text: {
			en: 'AI-assisted contact-center platform connecting agents, CRM data and real-time reporting.',
			fr: "Plateforme de centre de contact assistée par l'IA reliant agents, données CRM et rapports en temps réel."
		}
	},
	{
		title: 'Dar Al-Ilm LMS',
		url: 'https://learn.qaranetwork.com/',
		image: '/images/dar-al-ilm.png',
		embed: true,
		tags: ['SvelteKit', 'Laravel', 'MySQL', 'i18n'],
		text: {
			en: 'Multilingual e-learning platform with courses, learners, trainers and administration.',
			fr: 'Plateforme e-learning multilingue avec cours, apprenants, formateurs et administration.'
		}
	},
	{
		title: 'Bahija Store',
		url: 'https://bahijastore.vercel.app/',
		image: '/images/bahijastore-screenshot.png',
		embed: true,
		tags: ['Next.js', 'MongoDB', 'E-commerce'],
		text: {
			en: 'Online shop with product catalogue, cart and order management.',
			fr: 'Boutique en ligne avec catalogue produits, panier et gestion des commandes.'
		}
	}
];

export const brand = {
	tagline: { en: 'IT services & custom software', fr: 'Services informatiques & développement sur mesure' } as L,
	heroTitle: {
		en: 'Web, software and AI services for your business',
		fr: 'Services web, logiciels et IA pour votre entreprise'
	} as L,
	heroText: {
		en: 'Digital solutions that help businesses, schools and organisations modernise how they work, teach and serve their customers. From digital transformation to e-learning, CRM, online shops and AI automation: a clear scope, and the source code is yours.',
		fr: "Des solutions digitales qui aident les entreprises, les écoles et les organisations à moderniser leur façon de travailler, d'enseigner et de servir leurs clients. De la transformation digitale à l'éducation en ligne, au CRM, à la vente en ligne et à l'automatisation par l'IA : un périmètre clair, et le code source vous appartient."
	} as L
};

export const pick = (v: L, lang: 'en' | 'fr') => v[lang];
