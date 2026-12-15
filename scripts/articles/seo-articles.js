// Long-form articles written for search traffic and AdSense review.
// Markdown subset supported by src/lib/utils/markdown.ts:
// ## / ### headings, **bold**, *italic*, "- " lists, "> " quotes, paragraphs.

export const articles = [
	{
		slug: 'laravel-vs-nodejs-backend',
		image: '/images/blog/laravel-vs-nodejs-backend.jpg',
		tags: ['Laravel', 'Node.js', 'Backend', 'Architecture'],
		readTime: 7,
		date: '2026-12-04T09:00:00.000Z',
		title: {
			fr: 'Laravel ou Node.js : quel backend choisir pour votre projet web ?',
			en: 'Laravel or Node.js: which backend should you choose for your web project?'
		},
		excerpt: {
			fr: "Laravel et Node.js sont deux choix solides, mais ils ne répondent pas aux mêmes besoins. Voici une comparaison concrète pour choisir selon votre projet, votre équipe et votre budget.",
			en: 'Laravel and Node.js are both solid choices, but they solve different problems. Here is a practical comparison to choose based on your project, your team and your budget.'
		},
		content: {
			fr: `## Pourquoi cette question revient dans chaque projet

Quand un client me contacte pour une application web, l'une des premières décisions techniques porte sur le backend : la partie invisible qui gère les données, les comptes utilisateurs, les paiements et la logique métier. Les deux options qui reviennent le plus souvent sont **Laravel** (PHP) et **Node.js** (JavaScript). J'ai livré des projets en production avec les deux. Aucun n'est « meilleur » dans l'absolu : chacun brille dans un contexte précis.

## Laravel en bref

Laravel est un framework PHP complet. Il fournit dès l'installation presque tout ce dont une application de gestion a besoin :

- un ORM (Eloquent) pour manipuler la base de données sans écrire de SQL à la main ;
- l'authentification, les rôles et les permissions ;
- les files d'attente pour les tâches longues (e-mails, exports, imports) ;
- la planification de tâches, la validation des formulaires, l'envoi d'e-mails ;
- un écosystème officiel mature : Sanctum pour les API, Horizon pour les files, Nova ou Filament pour les back-offices.

Résultat : on passe moins de temps à assembler des briques et plus de temps sur le métier du client.

## Node.js en bref

Node.js n'est pas un framework mais un environnement d'exécution JavaScript côté serveur. On l'utilise avec un framework comme Express, Fastify ou NestJS. Sa force principale est son modèle **non bloquant** : il gère très bien un grand nombre de connexions simultanées, ce qui en fait un excellent choix pour le temps réel.

- WebSockets et notifications instantanées ;
- tableaux de bord en direct ;
- centres d'appels, chat, outils collaboratifs ;
- un seul langage (JavaScript ou TypeScript) du frontend au backend.

## Comparaison point par point

### Vitesse de développement

Pour une application de gestion classique (CRM, ERP, plateforme de formation, back-office e-commerce), **Laravel** est généralement plus rapide à livrer : les conventions sont claires et les fonctionnalités standard existent déjà. Avec Node.js, il faut davantage choisir et assembler les bibliothèques, ce qui demande plus de décisions d'architecture.

### Temps réel et forte concurrence

Si votre produit repose sur des échanges en direct (appels, messagerie, suivi en temps réel), **Node.js** a l'avantage. Laravel sait aussi faire du temps réel (Reverb, Pusher), mais Node.js est conçu pour cela dès le départ.

### Performance

Dans la grande majorité des projets, la performance dépend surtout de la qualité des requêtes à la base de données, du cache et de l'architecture, bien plus que du langage. Une application Laravel bien optimisée est rapide ; une application Node.js mal conçue sera lente.

### Recrutement et maintenance

PHP et JavaScript sont tous deux très répandus. La vraie question est : qui maintiendra le projet après la livraison ? Si votre équipe interne connaît déjà JavaScript, Node.js simplifie la passation. Si vous travaillez avec une agence ou un freelance PHP, Laravel est un choix sûr et très bien documenté.

### Hébergement et coût

Laravel tourne sur pratiquement n'importe quel hébergement, y compris des offres mutualisées peu coûteuses. Node.js demande un serveur qui exécute un processus en continu (VPS, conteneur ou plateforme serverless). Pour un petit budget, Laravel est souvent plus économique à héberger.

## Mon conseil selon votre projet

- **Site vitrine, blog, petite boutique** : ni l'un ni l'autre n'est indispensable ; un CMS ou un framework frontend statique suffit souvent.
- **Application de gestion, plateforme e-learning, SaaS B2B** : Laravel, pour la rapidité de livraison et la richesse de l'écosystème.
- **Temps réel, centre d'appels, chat, collaboration** : Node.js (idéalement avec TypeScript et NestJS).
- **Projet ambitieux avec plusieurs services** : les deux peuvent cohabiter. Laravel pour le cœur métier et l'administration, Node.js pour le service temps réel.

## Un exemple : la même route dans les deux mondes

Pour sentir la différence, voici une route qui renvoie la liste des cours publiés, écrite des deux façons. Le résultat côté client est identique.

\`\`\`php
// Laravel : routes/api.php
Route::get('/cours', function () {
    return Course::where('published', true)->orderBy('title')->get();
});
\`\`\`

\`\`\`js
// Node.js avec Express
app.get('/cours', async (req, res) => {
  const cours = await Course.find({ published: true }).sort('title');
  res.json(cours);
});
\`\`\`

Laravel apporte d'office l'authentification, la validation, les files de tâches et les migrations de base de données. Avec Node.js, vous choisissez et assemblez ces briques vous-même : plus de liberté, mais plus de décisions à prendre et à maintenir. Pour une équipe réduite qui veut livrer vite un produit classique, cette différence pèse souvent plus que la vitesse brute du langage.

## En résumé

> Choisissez la technologie en fonction du problème à résoudre et de l'équipe qui maintiendra le projet, pas en fonction de la mode.

Vous hésitez pour votre propre projet ? Décrivez-le-moi via la page Contact : je vous dirai quelle architecture je recommanderais, et pourquoi.`,
			en: `## Why this question comes up in every project

When a client contacts me about a web application, one of the first technical decisions is the backend: the invisible part that handles data, user accounts, payments and business logic. The two options that come up most often are **Laravel** (PHP) and **Node.js** (JavaScript). I have shipped production projects with both. Neither is "better" in absolute terms: each one shines in a specific context.

## Laravel in a nutshell

Laravel is a full-featured PHP framework. Out of the box it provides almost everything a business application needs:

- an ORM (Eloquent) to work with the database without hand-writing SQL;
- authentication, roles and permissions;
- queues for long-running jobs (emails, exports, imports);
- task scheduling, form validation, email sending;
- a mature official ecosystem: Sanctum for APIs, Horizon for queues, Nova or Filament for admin panels.

The result: less time assembling building blocks and more time spent on the client's actual business.

## Node.js in a nutshell

Node.js is not a framework but a server-side JavaScript runtime, used with a framework such as Express, Fastify or NestJS. Its main strength is its **non-blocking** model: it handles a large number of simultaneous connections very well, which makes it an excellent choice for real-time features.

- WebSockets and instant notifications;
- live dashboards;
- contact centers, chat, collaboration tools;
- one language (JavaScript or TypeScript) from frontend to backend.

## Point-by-point comparison

### Development speed

For a classic business application (CRM, ERP, learning platform, e-commerce back office), **Laravel** is usually faster to deliver: conventions are clear and standard features already exist. With Node.js you choose and assemble more libraries yourself, which means more architecture decisions.

### Real time and high concurrency

If your product relies on live interactions (calls, messaging, real-time tracking), **Node.js** has the edge. Laravel can do real time too (Reverb, Pusher), but Node.js was designed for it from day one.

### Performance

In the vast majority of projects, performance depends far more on database queries, caching and architecture than on the language. A well-optimised Laravel app is fast; a poorly designed Node.js app will be slow.

### Hiring and maintenance

PHP and JavaScript are both widespread. The real question is: who will maintain the project after delivery? If your in-house team already knows JavaScript, Node.js makes the hand-over easier. If you work with a PHP agency or freelancer, Laravel is a safe and very well documented choice.

### Hosting and cost

Laravel runs on almost any host, including cheap shared hosting. Node.js needs a server that keeps a process running (VPS, container or serverless platform). On a tight budget, Laravel is often cheaper to host.

## My recommendation by project type

- **Showcase site, blog, small shop**: neither is essential; a CMS or a static frontend framework is often enough.
- **Business application, e-learning platform, B2B SaaS**: Laravel, for delivery speed and ecosystem depth.
- **Real time, contact center, chat, collaboration**: Node.js (ideally with TypeScript and NestJS).
- **Ambitious multi-service product**: both can live together. Laravel for the core business and admin, Node.js for the real-time service.

## An example: the same route in both worlds

To feel the difference, here is a route that returns the list of published courses, written both ways. The result for the client is identical.

\`\`\`php
// Laravel: routes/api.php
Route::get('/courses', function () {
    return Course::where('published', true)->orderBy('title')->get();
});
\`\`\`

\`\`\`js
// Node.js with Express
app.get('/courses', async (req, res) => {
  const courses = await Course.find({ published: true }).sort('title');
  res.json(courses);
});
\`\`\`

Laravel ships with authentication, validation, job queues and database migrations out of the box. With Node.js you pick and assemble those pieces yourself: more freedom, but more decisions to make and maintain. For a small team that wants to ship a classic product quickly, that difference often matters more than raw language speed.

## Summary

> Pick the technology for the problem you need to solve and the team that will maintain it, not for the trend of the moment.

Not sure what fits your project? Describe it on the Contact page and I will tell you which architecture I would recommend, and why.`
		}
	},
	{
		slug: 'build-elearning-platform-lms-guide',
		image: '/images/blog/build-elearning-platform-lms-guide.jpg',
		tags: ['E-learning', 'LMS', 'EdTech', 'Laravel'],
		readTime: 8,
		date: '2026-12-03T09:00:00.000Z',
		title: {
			fr: 'Créer une plateforme e-learning (LMS) : le guide complet',
			en: 'Building an e-learning platform (LMS): the complete guide'
		},
		excerpt: {
			fr: "Fonctionnalités indispensables, choix entre solution existante et développement sur mesure, étapes du projet et pièges à éviter : tout ce qu'il faut savoir avant de lancer votre plateforme de formation en ligne.",
			en: 'Must-have features, off-the-shelf versus custom development, project steps and pitfalls to avoid: everything you need to know before launching your online learning platform.'
		},
		content: {
			fr: `## Qu'est-ce qu'un LMS ?

Un **LMS** (Learning Management System) est une plateforme qui permet de diffuser des formations en ligne, de suivre la progression des apprenants et d'évaluer leurs acquis. Écoles, centres de formation, entreprises et formateurs indépendants l'utilisent pour proposer des cours accessibles à tout moment, sur ordinateur comme sur mobile.

J'ai conçu et développé **Dar Al-Ilm**, une plateforme d'apprentissage en ligne actuellement en production. Ce guide reprend les questions que je pose à chaque client avant de démarrer un projet de ce type.

## Les fonctionnalités indispensables

### Pour les apprenants

- inscription et connexion simples, y compris sur mobile ;
- catalogue de cours avec recherche et filtres ;
- lecteur de leçons : vidéo, texte, documents PDF ;
- suivi de progression clair (« 60 % du module terminé ») ;
- quiz et exercices avec correction automatique ;
- certificat de réussite téléchargeable.

### Pour les formateurs et l'administration

- éditeur de cours structuré en modules et leçons ;
- gestion des inscriptions, des groupes et des classes ;
- tableau de bord des résultats et de l'assiduité ;
- communication avec les apprenants (annonces, messages, e-mails) ;
- gestion des rôles : administrateur, formateur, apprenant, parent.

### Selon votre modèle économique

- paiement en ligne et abonnements ;
- coupons et offres groupées ;
- facturation automatique.

## Solution existante ou développement sur mesure ?

### Les solutions existantes

Moodle, LearnDash (WordPress) ou des plateformes hébergées permettent de démarrer vite. Elles conviennent si vos besoins sont standards et si vous acceptez leurs limites de design, de parcours et d'évolution.

### Le développement sur mesure

Il devient pertinent lorsque :

- votre pédagogie ne rentre pas dans les cases d'un outil standard ;
- vous voulez une expérience à votre image, sans frais de licence par utilisateur ;
- vous devez vous intégrer à des systèmes existants (ERP, CRM, gestion scolaire) ;
- la plateforme est le cœur de votre activité et doit évoluer avec elle.

> Un bon compromis consiste souvent à démarrer avec un périmètre réduit sur mesure, puis à enrichir la plateforme à partir des retours réels des apprenants.

## Les étapes d'un projet LMS réussi

### 1. Cadrage

Qui sont les apprenants ? Quel type de contenus ? Comment mesurer la réussite ? Cette étape évite les fonctionnalités inutiles et les oublis coûteux.

### 2. Maquettes et parcours

On dessine les écrans clés (accueil, cours, leçon, tableau de bord) et on les fait valider avant d'écrire la moindre ligne de code.

### 3. Développement par itérations

Les fonctionnalités sont livrées par petits lots testables. Vous voyez la plateforme avancer chaque semaine au lieu d'attendre une livraison unique à la fin.

### 4. Tests avec de vrais utilisateurs

Un petit groupe d'apprenants et de formateurs teste la plateforme. Leurs retours sont souvent les plus précieux du projet.

### 5. Mise en ligne et suivi

Hébergement, sauvegardes, sécurité, mises à jour et statistiques d'usage : une plateforme vivante a besoin d'un suivi régulier.

## Les pièges à éviter

- **Négliger le mobile** : une grande partie des apprenants suivent leurs cours depuis un téléphone.
- **Vouloir tout lancer d'un coup** : mieux vaut un premier périmètre solide que vingt fonctionnalités inachevées.
- **Oublier les formateurs** : si créer un cours est fastidieux, la plateforme restera vide.
- **Sous-estimer les vidéos** : leur hébergement et leur diffusion ont un coût et doivent être prévus dès le départ.
- **Ignorer les données personnelles** : les informations des apprenants, surtout mineurs, doivent être protégées.

## La stack technique que je recommande

Pour un LMS sur mesure, j'utilise généralement **Laravel** pour le backend (comptes, cours, progression, paiements) et **React** ou **SvelteKit** pour une interface rapide et agréable, avec une base de données MySQL ou PostgreSQL. Les vidéos sont confiées à un service spécialisé pour garantir une lecture fluide.

## Un budget de départ réaliste : comment le découper

Un projet LMS se découpe bien en lots. Voici un exemple de découpage pour une première version, à adapter à votre cas :

- **Lot 1, socle** : comptes, rôles (apprenant, formateur, administrateur), catalogue de cours.
- **Lot 2, contenu** : leçons texte et vidéo, ordre des modules, progression enregistrée.
- **Lot 3, évaluation** : quiz, notes, seuil de réussite, attestation PDF.
- **Lot 4, pilotage** : tableau de bord administrateur, export des résultats.
- **Lot 5, confort** : notifications par e-mail, recherche, version mobile soignée.

Livrez le lot 1 et le lot 2 à un petit groupe d'apprenants test avant d'investir dans les suivants. Ce que disent les premiers utilisateurs réoriente souvent les lots 3 à 5, et vous évite de payer des fonctions que personne n'utilise.

## Conclusion

Une plateforme e-learning réussie n'est pas celle qui a le plus de fonctionnalités, mais celle que les apprenants utilisent vraiment jusqu'au bout. Vous avez un projet de formation en ligne ? Présentez-le-moi via la page Contact : nous définirons ensemble le premier périmètre à lancer.`,
			en: `## What is an LMS?

An **LMS** (Learning Management System) is a platform for delivering online courses, tracking learner progress and assessing what they have learned. Schools, training centers, companies and independent trainers use it to offer courses that can be followed anytime, on desktop or mobile.

I designed and built **Dar Al-Ilm**, an online learning platform currently in production. This guide covers the questions I ask every client before starting this kind of project.

## Must-have features

### For learners

- simple sign-up and login, including on mobile;
- course catalog with search and filters;
- lesson player: video, text, PDF documents;
- clear progress tracking ("60% of the module completed");
- quizzes and exercises with automatic grading;
- downloadable certificate of completion.

### For trainers and administrators

- course editor organised into modules and lessons;
- enrolment, group and class management;
- dashboard for results and attendance;
- communication with learners (announcements, messages, emails);
- role management: admin, trainer, learner, parent.

### Depending on your business model

- online payment and subscriptions;
- coupons and bundles;
- automatic invoicing.

## Off-the-shelf or custom-built?

### Off-the-shelf solutions

Moodle, LearnDash (WordPress) or hosted platforms let you start quickly. They work well if your needs are standard and you can accept their limits on design, learning paths and future changes.

### Custom development

It becomes worthwhile when:

- your teaching approach does not fit a standard tool;
- you want an experience that reflects your brand, without per-user licence fees;
- you need to integrate with existing systems (ERP, CRM, school management);
- the platform is the core of your business and must evolve with it.

> A good compromise is often to start with a small custom scope, then grow the platform based on real learner feedback.

## Steps of a successful LMS project

### 1. Scoping

Who are the learners? What kind of content? How will success be measured? This step avoids useless features and costly omissions.

### 2. Wireframes and user journeys

We design the key screens (home, course, lesson, dashboard) and validate them before writing a single line of code.

### 3. Iterative development

Features are delivered in small, testable batches. You see the platform progress every week instead of waiting for one big delivery at the end.

### 4. Testing with real users

A small group of learners and trainers tries the platform. Their feedback is often the most valuable input of the whole project.

### 5. Launch and follow-up

Hosting, backups, security, updates and usage analytics: a living platform needs regular care.

## Pitfalls to avoid

- **Ignoring mobile**: many learners follow their courses on a phone.
- **Launching everything at once**: a solid first scope beats twenty unfinished features.
- **Forgetting trainers**: if creating a course is tedious, the platform will stay empty.
- **Underestimating video**: hosting and streaming have a cost and must be planned from the start.
- **Overlooking personal data**: learner information, especially for minors, must be protected.

## The tech stack I recommend

For a custom LMS I usually use **Laravel** for the backend (accounts, courses, progress, payments) and **React** or **SvelteKit** for a fast, pleasant interface, with a MySQL or PostgreSQL database. Videos are handled by a dedicated service to guarantee smooth playback.

## A realistic starting budget: how to split it

An LMS project splits well into work packages. Here is an example split for a first version, to adapt to your case:

- **Package 1, foundation**: accounts, roles (learner, instructor, administrator), course catalogue.
- **Package 2, content**: text and video lessons, module order, saved progress.
- **Package 3, assessment**: quizzes, grades, pass mark, PDF certificate.
- **Package 4, reporting**: admin dashboard, results export.
- **Package 5, comfort**: email notifications, search, polished mobile version.

Deliver packages 1 and 2 to a small group of test learners before investing in the rest. What the first users say often reshapes packages 3 to 5 and saves you from paying for features nobody uses.

## Conclusion

A successful e-learning platform is not the one with the most features, but the one learners actually use until the end. Have an online training project? Tell me about it on the Contact page and we will define the first scope to launch together.`
		}
	},
	{
		slug: 'how-to-hire-freelance-web-developer',
		image: '/images/blog/how-to-hire-freelance-web-developer.jpg',
		tags: ['Freelance', 'Web Development', 'Project Management'],
		readTime: 6,
		date: '2026-12-02T09:00:00.000Z',
		title: {
			fr: 'Choisir un développeur web freelance : 10 questions à poser avant de signer',
			en: 'Hiring a freelance web developer: 10 questions to ask before you sign'
		},
		excerpt: {
			fr: "Portfolio, méthode de travail, propriété du code, maintenance… Les 10 questions qui permettent d'éviter les mauvaises surprises et de trouver le bon développeur pour votre projet.",
			en: 'Portfolio, way of working, code ownership, maintenance… The 10 questions that help you avoid bad surprises and find the right developer for your project.'
		},
		content: {
			fr: `## Pourquoi bien choisir dès le départ

Un projet web raté coûte rarement à cause du prix de départ : il coûte à cause des retards, des fonctionnalités mal comprises et du code impossible à reprendre. En tant que développeur freelance, voici les questions que je conseille à tout client de poser, à moi comme aux autres.

## Les 10 questions

### 1. Pouvez-vous me montrer des projets en production ?

Des maquettes ou des captures ne suffisent pas. Demandez des liens vers des sites ou des applications **réellement en ligne**, et testez-les vous-même sur mobile.

### 2. Avez-vous déjà réalisé un projet similaire au mien ?

Un développeur qui a déjà construit une plateforme de formation, une boutique ou un outil métier comparable connaît les pièges du domaine et vous fera gagner du temps.

### 3. Comment allez-vous comprendre mon besoin ?

Méfiez-vous d'un devis envoyé sans aucune question. Un bon prestataire reformule votre besoin, propose un périmètre et signale ce qui est flou.

### 4. Comment se déroule le projet, étape par étape ?

Demandez un planning avec des livraisons intermédiaires. Voir le projet avancer régulièrement vaut mieux qu'une seule livraison finale.

### 5. Comment et quand pourrai-je tester ?

Vous devez disposer d'une version de test accessible en ligne pour valider chaque étape avant la mise en production.

### 6. À qui appartiendra le code source ?

Le code et les accès (hébergement, nom de domaine, base de données) doivent vous appartenir à la fin du projet. Faites-le écrire noir sur blanc.

### 7. Quelles technologies allez-vous utiliser, et pourquoi ?

La réponse doit être compréhensible et justifiée par votre projet, pas par les préférences du développeur. Privilégiez des technologies répandues, pour pouvoir trouver facilement quelqu'un d'autre plus tard si besoin.

### 8. Que se passe-t-il après la mise en ligne ?

Corrections de bugs, mises à jour de sécurité, sauvegardes, évolutions : clarifiez ce qui est inclus, pendant combien de temps, et à quel tarif ensuite.

### 9. Comment gérez-vous la sécurité et les données personnelles ?

Mots de passe chiffrés, connexion HTTPS, sauvegardes régulières, accès limités : ce sont des bases non négociables, surtout si vous collectez des données clients.

### 10. Comment allons-nous communiquer ?

Fréquence des points, outil utilisé (e-mail, WhatsApp, visio), délai de réponse : une communication claire évite la majorité des malentendus.

## Les signaux d'alerte

- un prix très bas sans détail du périmètre ;
- aucune version de test avant la livraison finale ;
- un refus de vous transférer le code ou les accès ;
- des promesses de délais irréalistes ;
- aucune question posée sur votre activité.

## Comment noter les réponses

Poser les dix questions ne suffit pas, il faut savoir lire les réponses. Une grille simple : pour chaque question, donnez 0 si la réponse est évasive, 1 si elle est correcte mais générale, 2 si elle est précise et appuyée par un exemple.

- De 16 à 20 : candidat très solide, passez aux références.
- De 10 à 15 : sérieux, mais clarifiez les points faibles par écrit avant de signer.
- Moins de 10 : continuez à chercher.

Demandez toujours un **exemple vérifiable** : un site en ligne que vous pouvez ouvrir, le nom d'un ancien client que vous pouvez contacter. Quelqu'un qui travaille proprement n'hésite pas. Appelez au moins une référence et posez une seule question : « Referiez-vous appel à cette personne ? » Le ton de la réponse en dit souvent plus que les mots.

## Ce que je propose à mes clients

> Un périmètre écrit et validé ensemble, des livraisons régulières sur un environnement de test, un code qui vous appartient et un suivi après la mise en ligne.

Vous préparez un projet web ? Écrivez-moi depuis la page Contact avec quelques lignes sur votre besoin : je vous répondrai avec les questions qui permettront de le cadrer.`,
			en: `## Why choosing well from the start matters

A failed web project rarely costs money because of the initial price: it costs money because of delays, misunderstood features and code nobody else can take over. As a freelance developer, here are the questions I advise every client to ask, to me as well as to anyone else.

## The 10 questions

### 1. Can you show me projects that are live in production?

Mock-ups or screenshots are not enough. Ask for links to websites or apps that are **actually online**, and test them yourself on mobile.

### 2. Have you built a project similar to mine?

A developer who has already built a learning platform, an online shop or a comparable business tool knows the pitfalls of the domain and will save you time.

### 3. How will you understand my needs?

Be wary of a quote sent without a single question. A good provider rephrases your needs, proposes a scope and points out what is unclear.

### 4. How does the project run, step by step?

Ask for a schedule with intermediate deliveries. Seeing the project progress regularly beats a single final delivery.

### 5. How and when will I be able to test?

You should get an online test version to validate each step before going live.

### 6. Who will own the source code?

The code and all accounts (hosting, domain name, database) must belong to you at the end of the project. Get it in writing.

### 7. Which technologies will you use, and why?

The answer should be understandable and justified by your project, not by the developer's preferences. Favour widespread technologies so you can easily find someone else later if needed.

### 8. What happens after launch?

Bug fixes, security updates, backups, new features: clarify what is included, for how long, and the rate afterwards.

### 9. How do you handle security and personal data?

Hashed passwords, HTTPS, regular backups, restricted access: these are non-negotiable basics, especially if you collect customer data.

### 10. How will we communicate?

Meeting frequency, tools (email, WhatsApp, video calls), response time: clear communication prevents most misunderstandings.

## Red flags

- a very low price with no detailed scope;
- no test version before the final delivery;
- refusal to transfer the code or accounts;
- unrealistic deadline promises;
- no questions asked about your business.

## How to score the answers

Asking the ten questions is not enough; you must know how to read the answers. A simple grid: for each question give 0 if the answer is evasive, 1 if it is correct but generic, 2 if it is precise and backed by an example.

- 16 to 20: very solid candidate, move on to references.
- 10 to 15: serious, but clear up the weak points in writing before signing.
- Under 10: keep looking.

Always ask for a **verifiable example**: a live site you can open, the name of a past client you can contact. Someone who works properly does not hesitate. Call at least one reference and ask a single question: "Would you hire this person again?" The tone of the answer often says more than the words.

## What I offer my clients

> A written scope agreed together, regular deliveries on a test environment, code that belongs to you, and support after launch.

Planning a web project? Write to me from the Contact page with a few lines about your needs, and I will reply with the questions that will help scope it.`
		}
	},
	{
		slug: 'building-call-center-platform-harx-lessons',
		image: '/images/blog/building-call-center-platform-harx-lessons.jpg',
		tags: ['Contact Center', 'WebRTC', 'CRM', 'Architecture'],
		readTime: 9,
		date: '2026-12-05T09:00:00.000Z',
		title: {
			fr: "Construire une plateforme de centre d'appels : ce que j'ai appris sur HARX",
			en: 'Building a call-center platform: what I learned working on HARX'
		},
		excerpt: {
			fr: "Téléphonie dans le navigateur, distribution des appels, intégration CRM, analyse par IA : retour d'expérience concret sur la construction d'une plateforme de centre de contact dans le cloud.",
			en: 'Browser telephony, call distribution, CRM integration, AI analysis: a practical look back at building a cloud contact-center platform.'
		},
		content: {
			fr: `## Le contexte

Depuis février 2024, je travaille chez I-ETERIA sur **HARX**, une plateforme de centre de contact dans le cloud. Elle relie des agents, des superviseurs, un CRM et de la téléphonie dans un même outil. J'y interviens comme développeur full stack : back-end, intégrations, tableau de bord et temps réel.

Dans cet article, je ne cherche pas à décrire un produit fini. Je veux partager ce que ce type de projet apprend à un développeur, parce que les mêmes questions reviennent dans tous les centres d'appels, quelle que soit la taille de l'entreprise.

## Pourquoi un centre d'appels est un problème différent d'un site classique

Une application de gestion classique attend une action de l'utilisateur, répond, puis se tait. Un centre d'appels fonctionne autrement : **tout se passe en continu et en parallèle**.

- plusieurs dizaines d'agents travaillent en même temps ;
- chaque appel a un état qui change sans cesse (sonnerie, en cours, en attente, terminé) ;
- les superviseurs veulent voir cet état en direct, pas après un rafraîchissement de page ;
- une seconde de retard ou un appel mal routé se voit tout de suite côté client.

Cette contrainte de temps réel dicte la plupart des choix techniques.

## La téléphonie dans le navigateur avec WebRTC

L'un des gros morceaux du projet a été la gestion des appels en temps réel avec **WebRTC**. Cette technologie permet à l'agent de téléphoner directement depuis le navigateur, sans logiciel à installer ni téléphone physique.

Ce que j'en retiens :

- **l'audio est la partie facile à démontrer et la plus difficile à rendre fiable.** Un appel qui fonctionne sur le poste du développeur ne garantit rien sur le réseau d'un agent en télétravail ;
- il faut penser aux cas limites dès le départ : perte de connexion, micro refusé par le navigateur, changement de casque en cours d'appel ;
- l'interface doit toujours dire clairement à l'agent dans quel état il se trouve, sinon il ne sait plus s'il est joignable ou non.

## La distribution automatique des appels (ACD)

La **distribution automatique des appels** décide quel agent reçoit quel appel. En apparence, c'est une règle simple. En pratique, c'est là que la logique métier du client se concentre : compétences, langues, files d'attente, priorités, disponibilité.

Ma méthode pour ce type de logique :

- écrire les règles de routage de façon **lisible et testable**, séparées du code réseau ;
- garder une trace de chaque décision de routage, pour pouvoir répondre à la question « pourquoi cet appel est-il allé à cet agent ? » ;
- ne jamais mélanger l'état de l'agent (disponible, en pause) avec l'état de l'appel : ce sont deux machines à états distinctes.

## Les notifications en temps réel avec WebSockets

Pour que les agents et les superviseurs voient les changements immédiatement, j'ai mis en place un système de notifications temps réel basé sur les **WebSockets**. Le principe : au lieu que le navigateur interroge le serveur toutes les quelques secondes, le serveur pousse l'information dès qu'elle existe.

Ce que cela change :

- les tableaux de bord restent à jour sans recharger la page ;
- la charge sur le serveur est plus prévisible qu'avec une interrogation permanente ;
- en contrepartie, il faut gérer la **reconnexion** : une connexion qui tombe doit se rétablir toute seule et récupérer ce qui a été manqué.

## Relier le CRM : Zoho et les API Google

Un centre d'appels sans CRM oblige les agents à ressaisir les mêmes informations à chaque appel. J'ai développé des API RESTful pour l'intégration avec **Zoho CRM** et les services Google. L'objectif est simple : quand un appel arrive, l'agent voit tout de suite la fiche du client, et ce qui se passe pendant l'appel est enregistré au bon endroit.

Les points d'attention sur les intégrations :

- **les API externes tombent en panne et changent.** Il faut prévoir les erreurs, les délais d'attente et les reprises, plutôt que de supposer que tout répond toujours ;
- les limites de requêtes imposées par les services tiers doivent être respectées, sinon le CRM bloque l'accès au pire moment ;
- chaque synchronisation doit être **traçable**, pour pouvoir expliquer au client pourquoi une donnée est présente ou absente.

## Ajouter de l'IA : analyse d'appels et sentiment

J'ai également mis en place des analyses d'appels et une **analyse de sentiment** avec OpenAI. L'idée est d'aider les superviseurs à repérer les appels qui méritent une écoute, plutôt que d'en écouter au hasard.

Ma position sur l'IA dans ce contexte est prudente :

- c'est un **outil d'aide à la décision**, pas un juge. Un score de sentiment oriente l'attention du superviseur, il ne remplace pas son jugement ;
- il faut être transparent avec le client sur ce qui est analysé et pourquoi ;
- les données de conversation sont sensibles : on limite ce qu'on envoie, et on ne garde que ce qui est utile.

## Le tableau de bord en React

Les agents et les superviseurs vivent dans le tableau de bord, donc sa qualité conditionne l'adoption de tout le reste. J'ai créé l'interface d'administration responsive en **React**. Trois principes m'ont guidé :

- **montrer d'abord ce qui demande une action** : appels en attente, agents indisponibles, alertes ;
- limiter le nombre de clics pour les gestes répétitifs ;
- rester lisible quand il y a beaucoup de données, avec des filtres et des vues synthétiques plutôt qu'un mur de chiffres.

## La performance de la base de données

Avec autant d'événements, la base de données devient vite le goulot d'étranglement. J'ai travaillé sur l'optimisation des requêtes pour réduire les temps de réponse. La démarche reste toujours la même : **mesurer avant de modifier**, repérer les requêtes lentes, ajouter les bons index, éviter de charger plus de données que nécessaire, puis mesurer à nouveau.

## Ce que ce projet m'a appris

- **Le temps réel est un état d'esprit.** Il faut concevoir pour des événements qui arrivent dans le désordre, se répètent ou se perdent.
- **Les intégrations sont la moitié du travail.** Une plateforme est utile quand elle s'insère dans les outils déjà utilisés par le client.
- **La clarté de l'interface compte autant que la technique.** Un agent qui ne comprend pas l'écran ne tirera aucun bénéfice d'une architecture parfaite.
- **Mesurer plutôt que deviner**, que ce soit pour la performance ou pour la qualité des appels.

## Ce que fait un appel, étape par étape

Pour rendre les choses concrètes, voici le trajet simplifié d'un appel entrant dans une plateforme de ce type :

1. L'appel arrive sur la ligne et crée une **session** côté serveur.
2. Le moteur de distribution choisit un agent disponible selon ses règles (compétence, temps d'attente, charge).
3. Une notification WebSocket sonne dans le navigateur de l'agent, avec la fiche du contact déjà ouverte.
4. L'agent décroche : l'audio passe par WebRTC, sans logiciel à installer.
5. À la fin, la durée, le résultat et les notes sont envoyés au CRM, et l'enregistrement part à l'analyse.

Ce schéma est volontairement simplifié : il illustre l'ordre des étapes, pas l'implémentation exacte. Il montre surtout pourquoi chaque maillon doit tolérer les pannes : si l'étape 5 échoue, l'appel ne doit pas être perdu, il doit être rejoué plus tard. C'est ce qui sépare une démonstration d'un outil de production.

## Un projet de centre d'appels ?

Si vous préparez une plateforme de centre de contact, une intégration CRM ou un tableau de bord de supervision, je peux vous aider à cadrer le besoin et à le réaliser. Décrivez votre projet depuis la page Contact et vous recevrez une réponse écrite avec périmètre, délai et prix.`,
			en: `## The context

Since February 2024 I have been working at I-ETERIA on **HARX**, a cloud contact-center platform. It connects agents, supervisors, a CRM and telephony in a single tool. I work on it as a full stack developer: back end, integrations, dashboard and real-time features.

This article is not a product tour. I want to share what a project like this teaches a developer, because the same questions come up in every contact center, whatever the size of the company.

## Why a call center is a different problem from a regular website

A typical business application waits for a user action, answers, then goes quiet. A call center works differently: **everything happens continuously and in parallel**.

- dozens of agents work at the same time;
- every call has a state that keeps changing (ringing, in progress, on hold, finished);
- supervisors want to see that state live, not after a page refresh;
- a one-second delay or a badly routed call is immediately visible to the customer.

This real-time constraint drives most of the technical decisions.

## Browser telephony with WebRTC

One of the major parts of the project was handling real-time calls with **WebRTC**. This technology lets the agent make calls directly from the browser, with no software to install and no physical phone.

What I took away from it:

- **audio is the easiest part to demo and the hardest to make reliable.** A call that works on the developer's machine guarantees nothing on the network of an agent working from home;
- edge cases must be planned from the start: lost connection, microphone refused by the browser, headset changed in the middle of a call;
- the interface must always tell the agent clearly what state they are in, otherwise they no longer know whether they can receive calls.

## Automatic call distribution (ACD)

**Automatic call distribution** decides which agent receives which call. It looks like a simple rule. In practice it is where the client's business logic concentrates: skills, languages, queues, priorities, availability.

My method for this kind of logic:

- write the routing rules in a way that is **readable and testable**, separate from the network code;
- keep a record of every routing decision, so you can answer the question "why did this call go to this agent?";
- never mix the agent state (available, on break) with the call state: they are two separate state machines.

## Real-time notifications with WebSockets

So that agents and supervisors see changes immediately, I built a real-time notification system based on **WebSockets**. The principle: instead of the browser asking the server every few seconds, the server pushes the information as soon as it exists.

What it changes:

- dashboards stay up to date without reloading the page;
- the server load is more predictable than with constant polling;
- in return, you have to handle **reconnection**: a dropped connection must recover by itself and catch up on what was missed.

## Connecting the CRM: Zoho and the Google APIs

A call center without a CRM forces agents to re-type the same information on every call. I developed RESTful APIs for the integration with **Zoho CRM** and Google services. The goal is simple: when a call comes in, the agent immediately sees the customer record, and what happens during the call is saved in the right place.

Points of attention for integrations:

- **external APIs go down and change.** Plan for errors, timeouts and retries instead of assuming everything always answers;
- rate limits imposed by third-party services must be respected, otherwise the CRM blocks access at the worst possible moment;
- every synchronisation must be **traceable**, so you can explain to the client why a piece of data is present or missing.

## Adding AI: call analysis and sentiment

I also set up call analysis and **sentiment analysis** with OpenAI. The idea is to help supervisors spot the calls worth listening to, rather than listening to random ones.

My position on AI in this context is cautious:

- it is a **decision-support tool**, not a judge. A sentiment score directs the supervisor's attention, it does not replace their judgement;
- you must be transparent with the client about what is analysed and why;
- conversation data is sensitive: send as little as possible, and keep only what is useful.

## The React dashboard

Agents and supervisors live in the dashboard, so its quality determines whether everything else gets adopted. I built the responsive admin interface in **React**. Three principles guided me:

- **show first what requires action**: waiting calls, unavailable agents, alerts;
- limit the number of clicks for repeated tasks;
- stay readable when there is a lot of data, with filters and summary views instead of a wall of numbers.

## Database performance

With so many events, the database quickly becomes the bottleneck. I worked on query optimisation to reduce response times. The approach is always the same: **measure before changing**, find the slow queries, add the right indexes, avoid loading more data than needed, then measure again.

## What this project taught me

- **Real time is a mindset.** You design for events that arrive out of order, repeat or get lost.
- **Integrations are half of the work.** A platform is useful when it fits into the tools the client already uses.
- **Interface clarity matters as much as the technology.** An agent who does not understand the screen gets no benefit from a perfect architecture.
- **Measure instead of guessing**, whether for performance or for call quality.

## What happens to a call, step by step

To make this concrete, here is the simplified path of an incoming call in a platform of this kind:

1. The call arrives on the line and creates a **session** on the server.
2. The distribution engine picks an available agent according to its rules (skill, waiting time, workload).
3. A WebSocket notification rings in the agent's browser, with the contact record already open.
4. The agent answers: audio goes through WebRTC, with no software to install.
5. At the end, the duration, outcome and notes are sent to the CRM, and the recording goes off for analysis.

This diagram is deliberately simplified: it shows the order of the steps, not the exact implementation. Above all it shows why every link must tolerate failures: if step 5 fails, the call must not be lost, it must be replayed later. That is what separates a demo from a production tool.

## A call-center project?

If you are preparing a contact-center platform, a CRM integration or a supervision dashboard, I can help you scope it and build it. Describe your project from the Contact page and you will receive a written answer with scope, timeline and price.`
		}
	},
	{
		slug: 'multi-company-lms-architecture-dar-al-ilm',
		image: '/images/blog/multi-company-lms-architecture-dar-al-ilm.jpg',
		tags: ['LMS', 'E-learning', 'Architecture', 'Laravel'],
		readTime: 8,
		date: '2026-12-06T09:00:00.000Z',
		title: {
			fr: "Architecture d'un LMS multi-entreprises : leçons du projet Dar Al-Ilm",
			en: 'Architecture of a multi-company LMS: lessons from the Dar Al-Ilm project'
		},
		excerpt: {
			fr: "Rôles par entreprise, cours vidéo, évaluations, certifications, simulations pratiques et suivi des apprenants : ce que j'ai retenu en développant un LMS multi-entreprises.",
			en: 'Roles per company, video courses, assessments, certifications, practical simulations and learner tracking: what I learned building a multi-company LMS.'
		},
		content: {
			fr: `## Le projet

Entre février et octobre 2024, chez I-ETERIA, j'ai développé **Dar Al-Ilm**, un système de gestion de l'apprentissage (LMS) multi-entreprises pour HARX, destiné à des formations spécialisées, notamment la formation de traders. La plateforme est disponible en plusieurs langues et s'appuie sur **SvelteKit**, **Laravel** et **MySQL**.

Un LMS multi-entreprises pose des problèmes que ne pose pas un LMS mono-organisation. Voici les principaux, et la façon dont je les aborde.

## Plusieurs entreprises sur une seule plateforme

Dans un LMS multi-entreprises, plusieurs organisations utilisent la même application. Chacune a ses apprenants, ses formateurs, ses cours et ses rapports. La règle d'or : **les données d'une entreprise ne doivent jamais apparaître chez une autre**.

Ce que cela implique :

- chaque ressource (cours, utilisateur, évaluation) est rattachée à une entreprise, et chaque requête filtre sur celle-ci ;
- ce filtrage doit être **centralisé** dans le code, pas répété à la main dans chaque écran, sinon un oubli suffit à créer une fuite de données ;
- les tests doivent vérifier explicitement qu'un utilisateur de l'entreprise A ne voit rien de l'entreprise B.

## Le contrôle d'accès par rôle

J'ai mis en place un contrôle d'accès basé sur les rôles, à la fois **par entreprise** et **par type d'utilisateur**. Concrètement, un administrateur de plateforme, un administrateur d'entreprise, un formateur et un apprenant n'ont pas les mêmes droits ni les mêmes écrans.

Ma méthode :

- définir les rôles et leurs permissions **par écrit avant de coder**, avec le client ;
- vérifier les droits **côté serveur**, jamais uniquement en cachant un bouton dans l'interface ;
- garder les permissions simples : trop de cas particuliers rendent le système impossible à expliquer et à maintenir.

## Les cours : leçons vidéo, évaluations et certifications

Le cœur de la plateforme est le parcours de formation : des leçons vidéo, des évaluations pour contrôler la compréhension, puis une certification à la fin du cursus.

Quelques leçons :

- **la vidéo coûte cher en bande passante et en stockage.** Il faut décider dès le départ où elle est hébergée et comment elle est diffusée ;
- une évaluation doit être **claire pour l'apprenant** et **simple à corriger ou à noter automatiquement** pour le formateur ;
- une certification n'a de valeur que si les conditions pour l'obtenir sont claires et vérifiables. Les règles (note minimale, leçons obligatoires) doivent être explicites.

## Des simulations pour s'exercer

Pour la formation de traders, la lecture et la vidéo ne suffisent pas : l'apprenant doit pratiquer. La plateforme inclut des **simulations de trading interactives** et des exercices pratiques.

Ce que j'ai retenu de ce choix :

- la pratique guidée augmente l'engagement par rapport à une suite de vidéos ;
- les simulations doivent être clairement présentées comme un **exercice pédagogique** ;
- il faut les relier au suivi : un exercice dont on ne conserve pas le résultat n'aide ni l'apprenant ni le formateur.

## Suivre la progression et mesurer les résultats

Un LMS sans suivi est une médiathèque. J'ai développé un tableau de bord de **suivi de la progression** ainsi qu'un système de **reporting** sur les performances des apprenants.

Les questions auxquelles un bon suivi répond :

- où en est chaque apprenant dans son parcours ?
- quelles leçons ou évaluations posent problème à beaucoup de monde ?
- quels apprenants risquent d'abandonner et méritent un message du formateur ?

Mon conseil : **choisir peu d'indicateurs, mais les rendre fiables et lisibles.**

## Une plateforme multilingue

La plateforme gère plusieurs langues (i18n). Penser le multilingue **dès le début** évite beaucoup de réécriture : tous les textes passent par un système de traductions, les dates et les nombres sont formatés selon la langue, et l'interface reste souple quand un texte est plus long dans une langue que dans une autre.

## Ce que ce projet m'a appris

- **La séparation des données par entreprise est la première décision d'architecture**, pas un détail à régler à la fin.
- **Les rôles et les permissions méritent un vrai temps de conception** avec le client.
- **La pédagogie guide la technique**, et non l'inverse : un bon parcours se construit à partir de ce que l'apprenant doit savoir faire à la fin.
- **Le suivi donne sa valeur à la plateforme**, parce qu'il transforme des contenus en résultats mesurables.

## L'idée de base du cloisonnement, en code

Le principe d'un LMS multi-entreprises tient en une règle : chaque ligne de donnée appartient à une entreprise, et chaque requête est filtrée par cette entreprise. En Laravel, on l'exprime souvent avec un filtre global appliqué automatiquement :

\`\`\`php
// Simplifié : toutes les requêtes sur Course sont limitées à l'entreprise connectée
class CompanyScope implements Scope
{
    public function apply(Builder $builder, Model $model)
    {
        $builder->where('company_id', auth()->user()->company_id);
    }
}
\`\`\`

L'avantage de cette approche est que le développeur ne peut pas oublier le filtre : il s'applique partout, y compris dans les rapports et les exports. L'oubli d'un seul filtre est la cause classique des fuites de données entre clients. Ce code est une illustration simplifiée, une vraie plateforme ajoute des tests automatiques qui vérifient qu'un utilisateur de l'entreprise A ne voit jamais rien de l'entreprise B.

## Un projet de plateforme de formation ?

Si vous voulez lancer un LMS, une plateforme de cours en ligne ou un espace de formation pour votre organisation, je peux vous accompagner du cadrage à la mise en ligne. Écrivez-moi depuis la page Contact avec quelques lignes sur votre besoin et vous recevrez une réponse écrite avec périmètre, délai et prix.`,
			en: `## The project

Between February and October 2024, at I-ETERIA, I developed **Dar Al-Ilm**, a multi-company learning management system (LMS) for HARX, aimed at specialised training, including trader training. The platform is available in several languages and is built on **SvelteKit**, **Laravel** and **MySQL**.

A multi-company LMS raises problems that a single-organisation LMS does not. Here are the main ones, and how I approach them.

## Several companies on one platform

In a multi-company LMS, several organisations use the same application. Each has its own learners, trainers, courses and reports. The golden rule: **one company's data must never appear in another's**.

What this implies:

- every resource (course, user, assessment) is attached to a company, and every query filters on it;
- this filtering must be **centralised** in the code, not repeated by hand on every screen, otherwise a single oversight is enough to create a data leak;
- tests must explicitly check that a user of company A sees nothing from company B.

## Role-based access control

I implemented role-based access control, both **per company** and **per user type**. In practice, a platform administrator, a company administrator, a trainer and a learner do not have the same rights or the same screens.

My method:

- define roles and their permissions **in writing before coding**, together with the client;
- check rights **on the server**, never only by hiding a button in the interface;
- keep permissions simple: too many special cases make the system impossible to explain and maintain.

## Courses: video lessons, assessments and certifications

The core of the platform is the learning path: video lessons, assessments to check understanding, then a certification at the end of the course.

A few lessons:

- **video is expensive in bandwidth and storage.** Decide from the start where it is hosted and how it is delivered;
- an assessment must be **clear for the learner** and **simple to grade or score automatically** for the trainer;
- a certification only has value if the conditions to earn it are clear and verifiable. The rules (minimum score, required lessons) must be explicit.

## Simulations to practise

For trader training, reading and video are not enough: the learner must practise. The platform includes **interactive trading simulations** and practical exercises.

What I took from this choice:

- guided practice increases engagement compared with a series of videos;
- simulations must be clearly presented as a **teaching exercise**;
- they must be connected to tracking: an exercise whose result is not kept helps neither the learner nor the trainer.

## Tracking progress and measuring results

An LMS without tracking is a media library. I developed a **progress tracking** dashboard and a **reporting** system on learner performance.

The questions good tracking answers:

- where is each learner in their path?
- which lessons or assessments are a problem for many people?
- which learners are at risk of dropping out and deserve a message from the trainer?

My advice: **choose a few indicators, but make them reliable and readable.**

## A multilingual platform

The platform handles several languages (i18n). Thinking about multilingual support **from the start** avoids a lot of rewriting: all texts go through a translation system, dates and numbers are formatted according to the language, and the interface stays flexible when a text is longer in one language than another.

## What this project taught me

- **Separating data by company is the first architecture decision**, not a detail to settle at the end.
- **Roles and permissions deserve real design time** with the client.
- **Pedagogy drives the technology**, not the other way round: a good path is built from what the learner must be able to do at the end.
- **Tracking gives the platform its value**, because it turns content into measurable results.

## The basic isolation idea, in code

The principle of a multi-company LMS fits in one rule: every row of data belongs to a company, and every query is filtered by that company. In Laravel it is often expressed with a global scope applied automatically:

\`\`\`php
// Simplified: every query on Course is limited to the signed-in company
class CompanyScope implements Scope
{
    public function apply(Builder $builder, Model $model)
    {
        $builder->where('company_id', auth()->user()->company_id);
    }
}
\`\`\`

The advantage is that a developer cannot forget the filter: it applies everywhere, including reports and exports. Forgetting a single filter is the classic cause of data leaks between customers. This code is a simplified illustration; a real platform adds automated tests that check a user from company A never sees anything from company B.

## A training platform project?

If you want to launch an LMS, an online course platform or a training space for your organisation, I can support you from scoping to launch. Write to me from the Contact page with a few lines about your needs and you will receive a written answer with scope, timeline and price.`
		}
	}
];
