/**
 * Long-form, service-specific content shown under each service page. It is kept apart from site.ts
 * so that every service gets its own signs, examples, method and questions instead of shared text.
 */
import type { L } from './site';

export interface ServiceDetail {
	signsTitle: L;
	signs: { en: string[]; fr: string[] };
	examplesTitle: L;
	examples: { title: L; text: L }[];
	approachTitle: L;
	approach: { en: string[]; fr: string[] };
	timelineTitle: L;
	timeline: L;
	factors: { en: string[]; fr: string[] };
	faq: { q: L; a: L }[];
}

const T = (en: string, fr: string): L => ({ en, fr });

export const serviceDetails: Record<string, ServiceDetail> = {
	'custom-web-applications': {
		signsTitle: T('Signs you need a custom application', 'Les signes qu’il vous faut une application sur mesure'),
		signs: {
			en: [
				'The same data is typed into two or three spreadsheets, and the copies never agree.',
				'Employees wait for one person to approve, export or send something by hand.',
				'Your off-the-shelf tool forces you to work around it, or charges per user for features you never use.',
				'Customers keep asking for a status you can only give by phone or email.'
			],
			fr: [
				'Les mêmes données sont saisies dans deux ou trois tableurs, et les copies ne concordent jamais.',
				'Des collègues attendent qu’une seule personne valide, exporte ou envoie quelque chose à la main.',
				'Votre outil du commerce vous oblige à le contourner, ou facture par utilisateur des fonctions que vous n’utilisez pas.',
				'Vos clients demandent sans cesse un statut que vous ne pouvez donner que par téléphone ou par e-mail.'
			]
		},
		examplesTitle: T('Typical projects', 'Projets types'),
		examples: [
			{ title: T('Client portal', 'Portail client'), text: T('Customers log in to follow their orders, download documents and open requests, instead of emailing your team.', 'Les clients se connectent pour suivre leurs commandes, télécharger leurs documents et ouvrir des demandes, au lieu d’écrire à votre équipe.') },
			{ title: T('Internal back-office', 'Back-office interne'), text: T('One place for records, approvals, roles and an audit trail, replacing a stack of spreadsheets.', 'Un seul endroit pour les dossiers, les validations, les rôles et l’historique, à la place d’une pile de tableurs.') },
			{ title: T('Booking and scheduling tool', 'Outil de réservation et de planning'), text: T('Availability, confirmations and reminders handled by the system, with a calendar your staff can trust.', 'Disponibilités, confirmations et rappels gérés par le système, avec un calendrier fiable pour votre équipe.') }
		],
		approachTitle: T('How I build it', 'Comment je le construis'),
		approach: {
			en: [
				'I start from the process, not from the screens. In a short workshop we list who does what today, where time is lost and what a good result looks like. That becomes a written scope with priorities, so the first version covers the 20% of features that remove 80% of the pain.',
				'The back-end is built first as a clear, documented API with proper access control, then the interface is built on top of it and shown to you early. You can test real screens every week and change direction while changes are still cheap.'
			],
			fr: [
				'Je pars du processus, pas des écrans. Dans un court atelier, nous listons qui fait quoi aujourd’hui, où le temps se perd et à quoi ressemble un bon résultat. Cela devient un périmètre écrit avec des priorités : la première version couvre les 20 % de fonctions qui suppriment 80 % des difficultés.',
				'Le back-end est construit d’abord, sous forme d’API claire et documentée avec un contrôle d’accès rigoureux. L’interface vient ensuite et vous est montrée tôt. Vous testez de vrais écrans chaque semaine et vous pouvez changer de direction tant que c’est peu coûteux.'
			]
		},
		timelineTitle: T('Timeline and what drives the price', 'Délais et facteurs de prix'),
		timeline: T('A focused first version usually takes 4 to 12 weeks. The quote is fixed once the scope is written.', 'Une première version ciblée demande en général de 4 à 12 semaines. Le devis est ferme dès que le périmètre est écrit.'),
		factors: {
			en: ['Number of user roles and permissions', 'Integrations with other tools (payment, email, accounting)', 'Volume and migration of existing data', 'Reports, exports and dashboards required'],
			fr: ['Nombre de rôles d’utilisateurs et de permissions', 'Intégrations avec d’autres outils (paiement, e-mail, comptabilité)', 'Volume et reprise des données existantes', 'Rapports, exports et tableaux de bord demandés']
		},
		faq: [
			{ q: T('Do I own the source code?', 'Le code source m’appartient-il ?'), a: T('Yes. The code, the database and the documentation are handed over to you at delivery, so another provider can take over at any time.', 'Oui. Le code, la base de données et la documentation vous sont remis à la livraison, pour qu’un autre prestataire puisse reprendre à tout moment.') },
			{ q: T('Can the application grow later?', 'L’application pourra-t-elle évoluer ?'), a: T('That is the point of starting with a focused first version. New modules are added on the same foundation, without rebuilding what already works.', 'C’est tout l’intérêt de commencer par une première version ciblée. De nouveaux modules s’ajoutent sur la même base, sans refaire ce qui fonctionne déjà.') },
			{ q: T('How do you handle security?', 'Comment gérez-vous la sécurité ?'), a: T('Role-based access, hashed passwords, validated inputs, HTTPS everywhere and regular backups. The checks are listed in the handover document.', 'Accès par rôles, mots de passe hachés, saisies validées, HTTPS partout et sauvegardes régulières. Les contrôles sont listés dans le document de remise.') },
			{ q: T('What do you need from me to start?', 'De quoi avez-vous besoin pour commencer ?'), a: T('A person who knows the process well and can answer questions during the workshop, plus examples of the documents or spreadsheets you use today.', 'Une personne qui connaît bien le processus et peut répondre aux questions pendant l’atelier, ainsi que des exemples des documents ou tableurs utilisés aujourd’hui.') }
		]
	},
	'elearning-lms-platforms': {
		signsTitle: T('Signs you need your own learning platform', 'Les signes qu’il vous faut votre propre plateforme de formation'),
		signs: {
			en: [
				'Your courses live in a mix of video links, PDFs and emails, with no way to see who finished what.',
				'You need certificates, quizzes or paid access, and your current tool does not support them.',
				'Several clients or departments need their own space, branding and reports.',
				'Per-learner licence fees on a hosted LMS are growing faster than your revenue.'
			],
			fr: [
				'Vos cours vivent dans un mélange de liens vidéo, de PDF et d’e-mails, sans moyen de savoir qui a fini quoi.',
				'Il vous faut des certificats, des quiz ou un accès payant, et votre outil actuel ne le permet pas.',
				'Plusieurs clients ou services ont besoin de leur propre espace, de leur image et de leurs rapports.',
				'Les licences par apprenant d’un LMS hébergé augmentent plus vite que votre chiffre d’affaires.'
			]
		},
		examplesTitle: T('Typical projects', 'Projets types'),
		examples: [
			{ title: T('Multi-company academy', 'Académie multi-entreprises'), text: T('Each company has its own learners, trainers and reports inside one platform. This is the model I built for Dar Al-Ilm.', 'Chaque entreprise a ses propres apprenants, formateurs et rapports dans une seule plateforme. C’est le modèle que j’ai construit pour Dar Al-Ilm.') },
			{ title: T('Course shop', 'Boutique de cours'), text: T('Paid courses with online payment, access control, progress tracking and downloadable certificates.', 'Cours payants avec paiement en ligne, contrôle d’accès, suivi de progression et certificats à télécharger.') },
			{ title: T('Internal training portal', 'Portail de formation interne'), text: T('Onboarding paths and compliance quizzes for staff, with completion reports for managers.', 'Parcours d’intégration et quiz de conformité pour les équipes, avec des rapports d’avancement pour les managers.') }
		],
		approachTitle: T('How I build it', 'Comment je le construis'),
		approach: {
			en: [
				'A learning platform succeeds or fails on the learner experience. I begin by mapping the path of a learner, a trainer and an administrator, then build the smallest set of screens that lets each of them do the job: enrol, learn, assess, follow progress.',
				'Content stays yours and portable. Courses, videos and questions are stored in a clear structure, so you can export them or move to another system later. Assessments, certificates and reports are built in from the start rather than added at the end.'
			],
			fr: [
				'Une plateforme de formation réussit ou échoue sur l’expérience de l’apprenant. Je commence par cartographier le parcours d’un apprenant, d’un formateur et d’un administrateur, puis je construis le plus petit ensemble d’écrans qui permet à chacun de faire son travail : s’inscrire, apprendre, être évalué, suivre sa progression.',
				'Le contenu reste le vôtre et portable. Cours, vidéos et questions sont stockés dans une structure claire, pour que vous puissiez les exporter ou changer de système plus tard. Évaluations, certificats et rapports sont intégrés dès le départ plutôt qu’ajoutés à la fin.'
			]
		},
		timelineTitle: T('Timeline and what drives the price', 'Délais et facteurs de prix'),
		timeline: T('A first usable platform typically takes 6 to 12 weeks, depending on how many roles and content types it must support.', 'Une première plateforme utilisable demande en général de 6 à 12 semaines, selon le nombre de rôles et de types de contenu à gérer.'),
		factors: {
			en: ['Number of organisations or clients sharing the platform', 'Video hosting and streaming needs', 'Type of assessments (quiz, assignment, practical simulation)', 'Payment, certificates and reporting requirements'],
			fr: ['Nombre d’organisations ou de clients qui partagent la plateforme', 'Besoins d’hébergement et de diffusion vidéo', 'Type d’évaluations (quiz, devoir, simulation pratique)', 'Exigences de paiement, de certificats et de rapports']
		},
		faq: [
			{ q: T('Should I build a platform or use an existing LMS?', 'Faut-il créer une plateforme ou utiliser un LMS existant ?'), a: T('If a standard LMS covers your needs at a fair price, use it. A custom platform makes sense when you need your own branding, several client spaces, special workflows or lower long-term costs.', 'Si un LMS standard couvre vos besoins à un prix correct, utilisez-le. Une plateforme sur mesure se justifie quand vous voulez votre image, plusieurs espaces clients, des parcours particuliers ou des coûts plus bas à long terme.') },
			{ q: T('Can learners follow courses on their phone?', 'Les apprenants peuvent-ils suivre les cours sur téléphone ?'), a: T('Yes. The interface is responsive and tested on mobile, including video playback and quizzes.', 'Oui. L’interface est responsive et testée sur mobile, y compris la lecture vidéo et les quiz.') },
			{ q: T('Do you support SCORM or xAPI?', 'Gérez-vous SCORM ou xAPI ?'), a: T('It can be added when you already have content in these formats. For new content, a simpler native format is usually faster and cheaper to maintain.', 'Cela peut être ajouté si vous avez déjà du contenu dans ces formats. Pour du contenu neuf, un format natif plus simple est généralement plus rapide et moins coûteux à maintenir.') },
			{ q: T('Who creates the course content?', 'Qui crée le contenu des cours ?'), a: T('You or your trainers do. I build the platform and train your team to publish and update content on their own.', 'Vous ou vos formateurs. Je construis la plateforme et je forme votre équipe à publier et mettre à jour le contenu en autonomie.') }
		]
	},
	'crm-call-center-integrations': {
		signsTitle: T('Signs your tools need to be connected', 'Les signes que vos outils doivent être connectés'),
		signs: {
			en: [
				'Agents switch between a phone tool, a CRM and a spreadsheet during every call.',
				'Managers wait until the end of the week for numbers that should be visible today.',
				'Leads from forms or ads are copied into the CRM by hand, and some get lost.',
				'Call recordings exist but nobody has time to listen to them.'
			],
			fr: [
				'Les agents passent d’un outil téléphonique à un CRM puis à un tableur à chaque appel.',
				'Les responsables attendent la fin de la semaine pour des chiffres qui devraient être visibles aujourd’hui.',
				'Les prospects issus de formulaires ou de publicités sont recopiés à la main dans le CRM, et certains se perdent.',
				'Les enregistrements d’appels existent, mais personne n’a le temps de les écouter.'
			]
		},
		examplesTitle: T('Typical projects', 'Projets types'),
		examples: [
			{ title: T('Browser-based calling', 'Appels depuis le navigateur'), text: T('Agents call and receive calls from a web screen that shows the customer record, with notes saved automatically.', 'Les agents appellent et reçoivent des appels depuis un écran web qui affiche la fiche client, avec des notes enregistrées automatiquement.') },
			{ title: T('Lead capture to CRM', 'Capture des prospects vers le CRM'), text: T('Website forms, ads and messages create or update CRM contacts instantly, with duplicates handled.', 'Formulaires du site, publicités et messages créent ou mettent à jour les contacts du CRM immédiatement, avec gestion des doublons.') },
			{ title: T('Live supervision and reports', 'Supervision et rapports en direct'), text: T('Call volumes, waiting times and agent activity on one dashboard, as in the HARX contact-center platform I worked on.', 'Volumes d’appels, temps d’attente et activité des agents sur un seul tableau de bord, comme sur la plateforme de centre de contact HARX sur laquelle j’ai travaillé.') }
		],
		approachTitle: T('How I build it', 'Comment je le construis'),
		approach: {
			en: [
				'I begin with an inventory of the tools you already pay for and the data that moves between them. Most of the value comes from removing double entry, so I connect existing systems through their APIs before suggesting anything new.',
				'Telephony and CRM data are sensitive. Access is limited by role, calls and personal data are stored with care, and every automatic action is logged so that a manager can always see what happened and why.'
			],
			fr: [
				'Je commence par un inventaire des outils que vous payez déjà et des données qui circulent entre eux. L’essentiel de la valeur vient de la fin de la double saisie : je connecte donc vos systèmes existants par leurs API avant de proposer quoi que ce soit de nouveau.',
				'Les données de téléphonie et de CRM sont sensibles. L’accès est limité par rôle, les appels et les données personnelles sont stockés avec soin, et chaque action automatique est journalisée pour qu’un responsable voie toujours ce qui s’est passé et pourquoi.'
			]
		},
		timelineTitle: T('Timeline and what drives the price', 'Délais et facteurs de prix'),
		timeline: T('A first integration between your CRM and one other tool often takes 2 to 4 weeks. A full contact-center platform is a multi-month project.', 'Une première intégration entre votre CRM et un autre outil prend souvent de 2 à 4 semaines. Une plateforme complète de centre de contact est un projet de plusieurs mois.'),
		factors: {
			en: ['Which CRM and telephony providers you use', 'Number of agents and call volume', 'Real-time needs (live dashboards, call routing)', 'Call recording, transcription and analysis'],
			fr: ['Le CRM et les fournisseurs de téléphonie utilisés', 'Nombre d’agents et volume d’appels', 'Besoins en temps réel (tableaux de bord en direct, routage des appels)', 'Enregistrement, transcription et analyse des appels']
		},
		faq: [
			{ q: T('Which CRMs can you connect?', 'Quels CRM pouvez-vous connecter ?'), a: T('Any CRM with a documented API or webhooks, such as HubSpot, Salesforce, Zoho or Pipedrive. If yours has none, we discuss an export-based approach.', 'Tout CRM disposant d’une API documentée ou de webhooks, comme HubSpot, Salesforce, Zoho ou Pipedrive. Si le vôtre n’en a pas, nous discutons d’une approche par export.') },
			{ q: T('Can calls be analysed automatically?', 'Les appels peuvent-ils être analysés automatiquement ?'), a: T('Yes: transcription, summaries and quality scoring can be added. I recommend starting with a sample of calls to check that the results are useful before automating everything.', 'Oui : transcription, résumés et notation de la qualité peuvent être ajoutés. Je recommande de commencer par un échantillon d’appels pour vérifier l’utilité des résultats avant tout automatiser.') },
			{ q: T('Will this work with our existing phone provider?', 'Est-ce compatible avec notre opérateur actuel ?'), a: T('Usually yes, when the provider offers a cloud telephony API. We check this in the first call so there is no surprise later.', 'Généralement oui, lorsque l’opérateur propose une API de téléphonie cloud. Nous le vérifions dès le premier échange pour éviter toute surprise.') },
			{ q: T('How do you protect customer data?', 'Comment protégez-vous les données clients ?'), a: T('Access by role, encrypted connections, minimal storage of personal data and an activity log. Retention rules are agreed with you in writing.', 'Accès par rôle, connexions chiffrées, stockage minimal des données personnelles et journal d’activité. Les règles de conservation sont convenues avec vous par écrit.') }
		]
	},
	'ai-integration-automation': {
		signsTitle: T('Tasks that are good candidates for automation', 'Les tâches qui se prêtent bien à l’automatisation'),
		signs: {
			en: [
				'Someone sorts incoming emails or requests into the same few categories every day.',
				'Data is copied from one document, form or tool into another.',
				'Staff write the same type of answer, report or summary over and over.',
				'A process stops whenever one person is away, because only they know the steps.'
			],
			fr: [
				'Quelqu’un trie chaque jour des e-mails ou des demandes dans les mêmes catégories.',
				'Des données sont recopiées d’un document, d’un formulaire ou d’un outil vers un autre.',
				'Les équipes rédigent sans cesse le même type de réponse, de rapport ou de résumé.',
				'Un processus s’arrête dès qu’une personne est absente, car elle seule connaît les étapes.'
			]
		},
		examplesTitle: T('Typical projects', 'Projets types'),
		examples: [
			{ title: T('Email and request triage', 'Tri des e-mails et des demandes'), text: T('Incoming messages are classified, routed to the right person and prepared with a draft answer that a human reviews.', 'Les messages entrants sont classés, dirigés vers la bonne personne et accompagnés d’un brouillon de réponse relu par un humain.') },
			{ title: T('Document data extraction', 'Extraction de données de documents'), text: T('Invoices, forms or contracts are read and their key fields sent to your spreadsheet or software.', 'Factures, formulaires ou contrats sont lus et leurs champs clés envoyés vers votre tableur ou votre logiciel.') },
			{ title: T('Assistant on your own content', 'Assistant sur vos propres contenus'), text: T('A chat assistant that answers from your documents and cites its sources, instead of inventing answers.', 'Un assistant de discussion qui répond à partir de vos documents et cite ses sources, au lieu d’inventer des réponses.') }
		],
		approachTitle: T('How I work', 'Ma façon de travailler'),
		approach: {
			en: [
				'I measure before I automate. We pick one task, time how long it takes today and decide what “good enough” looks like. A small pilot on real examples shows whether AI is the right tool or whether a simple rule or script does the job more reliably.',
				'AI makes mistakes, so the design keeps a person in the loop where errors would be costly. Outputs are logged, you can see why a decision was made, and you can switch the automation off without breaking the rest of your process.'
			],
			fr: [
				'Je mesure avant d’automatiser. Nous choisissons une tâche, nous chronométrons le temps qu’elle prend aujourd’hui et nous définissons ce qui serait « suffisamment bon ». Un petit pilote sur des cas réels montre si l’IA est le bon outil ou si une simple règle ou un script fait le travail de façon plus fiable.',
				'L’IA se trompe parfois : la conception garde donc une personne dans la boucle là où une erreur coûterait cher. Les résultats sont journalisés, vous pouvez voir pourquoi une décision a été prise, et vous pouvez désactiver l’automatisation sans casser le reste de votre processus.'
			]
		},
		timelineTitle: T('Timeline and what drives the price', 'Délais et facteurs de prix'),
		timeline: T('A pilot on one task usually takes 1 to 3 weeks. Extending it to production depends on volume and on how much human review you want.', 'Un pilote sur une tâche prend en général de 1 à 3 semaines. Le passage en production dépend du volume et de la part de relecture humaine souhaitée.'),
		factors: {
			en: ['Quality and format of the input data', 'Required accuracy and level of human review', 'Number of tools to connect', 'Usage volume, which sets the running cost of AI services'],
			fr: ['Qualité et format des données d’entrée', 'Précision exigée et niveau de relecture humaine', 'Nombre d’outils à connecter', 'Volume d’utilisation, qui détermine le coût d’exploitation des services d’IA']
		},
		faq: [
			{ q: T('Is my data sent to AI providers?', 'Mes données sont-elles envoyées à des fournisseurs d’IA ?'), a: T('Only what is needed for the task, and only to providers whose terms fit your requirements. We decide this together before building, and sensitive fields can be removed first.', 'Seulement ce qui est nécessaire à la tâche, et uniquement à des fournisseurs dont les conditions conviennent. Nous en décidons ensemble avant de construire, et les champs sensibles peuvent être retirés au préalable.') },
			{ q: T('Can AI answers be wrong?', 'Les réponses de l’IA peuvent-elles être fausses ?'), a: T('Yes, which is why important outputs are reviewed by a person and every result is logged. A pilot measures the real error rate before you rely on it.', 'Oui, c’est pourquoi les résultats importants sont relus par une personne et chaque résultat est journalisé. Un pilote mesure le taux d’erreur réel avant que vous ne vous y fiez.') },
			{ q: T('Do I need to change my software?', 'Dois-je changer de logiciel ?'), a: T('No. Automations connect to the tools you already use through their APIs, email or files.', 'Non. Les automatisations se connectent aux outils que vous utilisez déjà, via leurs API, l’e-mail ou des fichiers.') },
			{ q: T('What does it cost to run?', 'Combien cela coûte-t-il à l’usage ?'), a: T('Besides the one-time build, AI services bill by usage. I estimate this monthly cost from your volume before you commit.', 'En plus de la construction initiale, les services d’IA facturent à l’usage. J’estime ce coût mensuel à partir de votre volume avant que vous ne vous engagiez.') }
		]
	},
	'ecommerce-business-websites': {
		signsTitle: T('Signs your website needs work', 'Les signes que votre site doit évoluer'),
		signs: {
			en: [
				'Visitors leave within seconds, often because pages load slowly on mobile.',
				'You are not found on Google for your own business name or services.',
				'Orders arrive by message and are tracked by hand.',
				'You cannot update prices, photos or text without calling in a specialist.'
			],
			fr: [
				'Les visiteurs repartent en quelques secondes, souvent parce que les pages se chargent lentement sur mobile.',
				'On ne vous trouve pas sur Google pour le nom de votre entreprise ou vos services.',
				'Les commandes arrivent par message et sont suivies à la main.',
				'Vous ne pouvez pas modifier prix, photos ou textes sans faire appel à un prestataire.'
			]
		},
		examplesTitle: T('Typical projects', 'Projets types'),
		examples: [
			{ title: T('Business website', 'Site d’entreprise'), text: T('Clear presentation of services, references and contact options, fast on mobile and ready to be found on Google.', 'Présentation claire des services, des références et des moyens de contact, rapide sur mobile et prêt à être trouvé sur Google.') },
			{ title: T('Small online shop', 'Petite boutique en ligne'), text: T('Product pages, cart, secure payment and order emails, with an admin area to manage products and orders.', 'Pages produits, panier, paiement sécurisé et e-mails de commande, avec un espace d’administration pour gérer produits et commandes.') },
			{ title: T('Catalogue with quote requests', 'Catalogue avec demandes de devis'), text: T('For services and made-to-order products: visitors browse, then send a structured request that reaches your inbox.', 'Pour les services et produits sur mesure : les visiteurs parcourent le catalogue puis envoient une demande structurée qui arrive dans votre boîte mail.') }
		],
		approachTitle: T('How I build it', 'Comment je le construis'),
		approach: {
			en: [
				'Speed and clarity come first. Pages are light, text is real and readable, and each page has one clear next step for the visitor. Titles, descriptions, structured data and a sitemap are set up properly from the start, because they are far cheaper to do at build time than to fix later.',
				'For shops, I keep the checkout short and use trusted payment providers, so card details never touch your server. You get an admin area designed for someone with no technical background, and a short guide for day-to-day tasks.'
			],
			fr: [
				'La vitesse et la clarté passent en premier. Les pages sont légères, le texte est réel et lisible, et chaque page propose une seule suite évidente au visiteur. Titres, descriptions, données structurées et sitemap sont mis en place dès le départ, car c’est bien moins cher à la construction qu’en correction.',
				'Pour les boutiques, je garde un paiement court et j’utilise des prestataires de confiance, de sorte que les données de carte ne passent jamais par votre serveur. Vous disposez d’un espace d’administration pensé pour quelqu’un sans compétences techniques, avec un court guide pour les tâches courantes.'
			]
		},
		timelineTitle: T('Timeline and what drives the price', 'Délais et facteurs de prix'),
		timeline: T('A business website is usually ready in 1 to 3 weeks. A shop with payment and an admin area takes 3 to 6 weeks.', 'Un site d’entreprise est en général prêt en 1 à 3 semaines. Une boutique avec paiement et espace d’administration demande de 3 à 6 semaines.'),
		factors: {
			en: ['Number of pages and languages', 'Number of products and variants', 'Payment methods and delivery options', 'Content you provide versus content to be written'],
			fr: ['Nombre de pages et de langues', 'Nombre de produits et de variantes', 'Moyens de paiement et options de livraison', 'Contenu fourni par vous ou à rédiger']
		},
		faq: [
			{ q: T('Will my site appear on Google?', 'Mon site apparaîtra-t-il sur Google ?'), a: T('I set up the technical basics and submit the site, but ranking depends on your content, your competition and time. I will tell you honestly what to expect.', 'Je mets en place les bases techniques et je soumets le site, mais le classement dépend de votre contenu, de la concurrence et du temps. Je vous dirai honnêtement à quoi vous attendre.') },
			{ q: T('Can I edit the content myself?', 'Puis-je modifier le contenu moi-même ?'), a: T('Yes. Text, images, prices and products can be changed from an admin area without touching code.', 'Oui. Textes, images, prix et produits se modifient depuis un espace d’administration, sans toucher au code.') },
			{ q: T('Which payment methods can the shop accept?', 'Quels moyens de paiement la boutique peut-elle accepter ?'), a: T('Cards and PayPal through trusted providers, or payment on delivery or by bank transfer where that suits your market.', 'Cartes et PayPal via des prestataires de confiance, ou paiement à la livraison ou par virement lorsque cela convient à votre marché.') },
			{ q: T('Who handles hosting and the domain?', 'Qui s’occupe de l’hébergement et du domaine ?'), a: T('I can set them up in your name so that you stay the owner, and explain the small yearly costs before you decide.', 'Je peux les mettre en place à votre nom pour que vous en restiez propriétaire, et vous expliquer les petits coûts annuels avant que vous ne décidiez.') }
		]
	},
	'mobile-applications': {
		signsTitle: T('Is a mobile app the right choice?', 'Une application mobile est-elle le bon choix ?'),
		signs: {
			en: [
				'Your users need the camera, notifications, location or offline access, which a website handles poorly.',
				'Field staff record visits, deliveries or inspections away from an office.',
				'Customers return often and would benefit from a faster, logged-in experience.',
				'A responsive website already exists but does not give users a reason to come back.'
			],
			fr: [
				'Vos utilisateurs ont besoin de l’appareil photo, des notifications, de la localisation ou du mode hors ligne, que le web gère mal.',
				'Des équipes de terrain enregistrent des visites, livraisons ou inspections loin d’un bureau.',
				'Vos clients reviennent souvent et profiteraient d’une expérience plus rapide, avec connexion.',
				'Un site responsive existe déjà mais ne donne pas aux utilisateurs une raison de revenir.'
			]
		},
		examplesTitle: T('Typical projects', 'Projets types'),
		examples: [
			{ title: T('Customer companion app', 'Application compagnon pour clients'), text: T('Orders, bookings, loyalty or account information, with notifications that bring customers back.', 'Commandes, réservations, fidélité ou informations de compte, avec des notifications qui font revenir les clients.') },
			{ title: T('Field-team app', 'Application pour équipes de terrain'), text: T('Forms, photos and signatures captured on site, synced to your back-end even after a period without network.', 'Formulaires, photos et signatures saisis sur place et synchronisés avec votre back-end, même après une période sans réseau.') },
			{ title: T('App for an existing back-end', 'Application pour un back-end existant'), text: T('A mobile front-end for a platform that already works on the web, sharing the same accounts and data.', 'Un front-end mobile pour une plateforme qui fonctionne déjà sur le web, avec les mêmes comptes et les mêmes données.') }
		],
		approachTitle: T('How I build it', 'Comment je le construis'),
		approach: {
			en: [
				'First we check that an app is really needed. A progressive web app or a well-made mobile site is sometimes enough and much cheaper. If an app is the better answer, I choose a cross-platform approach so one codebase serves Android and iOS, unless a feature truly needs native code.',
				'The app talks to a secure API, so the same back-end can serve a web version later. You get working builds to install on your own phone early, and I prepare the store listings and the release process with you.'
			],
			fr: [
				'Nous vérifions d’abord qu’une application est vraiment nécessaire. Une application web progressive ou un bon site mobile suffit parfois, pour bien moins cher. Si l’application est la meilleure réponse, je choisis une approche multiplateforme : un seul code pour Android et iOS, sauf si une fonction exige vraiment du code natif.',
				'L’application dialogue avec une API sécurisée, ce qui permet à un même back-end de servir une version web plus tard. Vous recevez tôt des versions à installer sur votre propre téléphone, et je prépare avec vous les fiches des stores et le processus de publication.'
			]
		},
		timelineTitle: T('Timeline and what drives the price', 'Délais et facteurs de prix'),
		timeline: T('A first version with a few core screens usually takes 6 to 10 weeks, plus store review time at the end.', 'Une première version avec quelques écrans essentiels demande en général de 6 à 10 semaines, plus le délai de validation des stores à la fin.'),
		factors: {
			en: ['Number of screens and features', 'Offline mode and background sync', 'Push notifications, maps, payments or camera use', 'Whether a back-end already exists or must be built'],
			fr: ['Nombre d’écrans et de fonctions', 'Mode hors ligne et synchronisation en arrière-plan', 'Notifications push, cartes, paiements ou usage de l’appareil photo', 'Existence d’un back-end ou nécessité d’en construire un']
		},
		faq: [
			{ q: T('Android, iOS or both?', 'Android, iOS ou les deux ?'), a: T('Both, in most cases, from one codebase. We can start with the platform most of your users have and add the other later.', 'Les deux, dans la plupart des cas, à partir d’un seul code. Nous pouvons commencer par la plateforme qu’utilisent la plupart de vos utilisateurs et ajouter l’autre ensuite.') },
			{ q: T('Who pays the store accounts?', 'Qui paie les comptes des stores ?'), a: T('The Apple and Google store accounts are in your name and at your cost, which keeps you the owner of the app. I guide you through creating them.', 'Les comptes Apple et Google pour les stores sont à votre nom et à votre charge, ce qui vous garde propriétaire de l’application. Je vous guide pour les créer.') },
			{ q: T('How long does store approval take?', 'Combien de temps dure la validation par les stores ?'), a: T('Usually from a day to about a week, and sometimes a correction is requested. I plan for that in the schedule.', 'Généralement d’un jour à environ une semaine, avec parfois une correction demandée. Je le prévois dans le planning.') },
			{ q: T('Can the app work without internet?', 'L’application peut-elle fonctionner sans Internet ?'), a: T('Yes, for the parts that need it. Data is stored on the phone and synchronised when the connection returns.', 'Oui, pour les parties qui en ont besoin. Les données sont stockées sur le téléphone et synchronisées au retour de la connexion.') }
		]
	},
	'maintenance-audit-performance': {
		signsTitle: T('Signs your software needs attention', 'Les signes que votre logiciel demande de l’attention'),
		signs: {
			en: [
				'Nobody remembers who built it, or how it is hosted and backed up.',
				'Pages have become slow, or errors appear at busy times.',
				'Updates are postponed because everyone fears breaking something.',
				'The framework or server versions are old and no longer receive security fixes.'
			],
			fr: [
				'Personne ne se souvient de qui l’a construit, ni de la façon dont il est hébergé et sauvegardé.',
				'Les pages sont devenues lentes, ou des erreurs apparaissent aux heures de pointe.',
				'Les mises à jour sont repoussées parce que tout le monde craint de casser quelque chose.',
				'Les versions du framework ou du serveur sont anciennes et ne reçoivent plus de correctifs de sécurité.'
			]
		},
		examplesTitle: T('Typical projects', 'Projets types'),
		examples: [
			{ title: T('Technical audit', 'Audit technique'), text: T('A review of the code, database, hosting and security, ending with a written report that ranks problems by urgency.', 'Revue du code, de la base de données, de l’hébergement et de la sécurité, avec un rapport écrit qui classe les problèmes par urgence.') },
			{ title: T('Speed improvement', 'Amélioration de la vitesse'), text: T('Measure first, then fix the real causes: heavy images, slow queries, missing caching, blocking scripts.', 'Mesurer d’abord, puis corriger les vraies causes : images lourdes, requêtes lentes, cache absent, scripts bloquants.') },
			{ title: T('Monthly maintenance plan', 'Forfait de maintenance mensuel'), text: T('Regular updates, backups checked by restoring them, monitoring and a fixed amount of time for small improvements.', 'Mises à jour régulières, sauvegardes vérifiées par restauration, supervision et un temps défini pour de petites améliorations.') }
		],
		approachTitle: T('How I work', 'Ma façon de travailler'),
		approach: {
			en: [
				'I begin by reading before I touch anything: the code, the logs, the database and the server setup. You receive a plain-language report that says what is fine, what is risky and what to do first, so you can decide with facts rather than fear.',
				'Changes are made on a copy and tested before they reach your live site, with a way back if something goes wrong. For maintenance plans, I report each month on what was updated and what I recommend next.'
			],
			fr: [
				'Je commence par lire avant de toucher à quoi que ce soit : le code, les journaux, la base de données et la configuration du serveur. Vous recevez un rapport en langage clair qui dit ce qui va bien, ce qui est risqué et ce qu’il faut faire en premier, pour décider sur des faits plutôt que sur la peur.',
				'Les modifications sont faites sur une copie et testées avant d’atteindre votre site en ligne, avec un retour arrière possible en cas de problème. Pour les forfaits de maintenance, je rends compte chaque mois de ce qui a été mis à jour et de ce que je recommande ensuite.'
			]
		},
		timelineTitle: T('Timeline and what drives the price', 'Délais et facteurs de prix'),
		timeline: T('An audit usually takes 2 to 5 days and produces a report. Fixes are then quoted separately, by priority.', 'Un audit prend en général de 2 à 5 jours et donne un rapport. Les corrections sont ensuite chiffrées séparément, par priorité.'),
		factors: {
			en: ['Size and age of the code base', 'Quality of the existing documentation', 'Traffic and hosting setup', 'How quickly problems must be fixed (response time)'],
			fr: ['Taille et ancienneté du code', 'Qualité de la documentation existante', 'Trafic et configuration d’hébergement', 'Rapidité de correction attendue (délai de réponse)']
		},
		faq: [
			{ q: T('Can you take over software someone else built?', 'Pouvez-vous reprendre un logiciel construit par quelqu’un d’autre ?'), a: T('Yes, as long as I can access the code and the hosting. The audit tells us how much work that takes.', 'Oui, tant que j’ai accès au code et à l’hébergement. L’audit nous dit l’ampleur du travail.') },
			{ q: T('What if there is no documentation?', 'Et s’il n’y a aucune documentation ?'), a: T('That is common. Writing a short technical document is part of taking over, so the next person is not in the same situation.', 'C’est fréquent. Rédiger un court document technique fait partie de la reprise, pour que la personne suivante ne se retrouve pas dans la même situation.') },
			{ q: T('How do you test backups?', 'Comment testez-vous les sauvegardes ?'), a: T('By restoring them to a test environment. A backup that has never been restored is only a hope.', 'En les restaurant dans un environnement de test. Une sauvegarde jamais restaurée n’est qu’un espoir.') },
			{ q: T('Do I have to sign a long contract?', 'Dois-je signer un contrat long ?'), a: T('No. Maintenance plans are monthly and can be stopped with a short notice, with all access handed back to you.', 'Non. Les forfaits de maintenance sont mensuels et peuvent être arrêtés avec un court préavis, tous les accès vous étant rendus.') }
		]
	}
};
