// Batch 1: web fundamentals. French only; the site falls back to French when there is no English text.
export const articles = [
	{
		slug: 'api-rest-expliquee-simplement',
		image: '/images/blog/api-rest.jpg',
		tags: ['Backend', 'Web Development', 'Architecture'],
		readTime: 5,
		date: '2026-12-04T08:00:00.000Z',
		title: { fr: "C'est quoi une API REST ? Explication simple pour les non-développeurs" },
		excerpt: { fr: "Le mot API revient dans tous les projets web. Voici ce qu'il désigne, comment fonctionne une API REST et pourquoi elle compte pour votre entreprise." },
		content: {
			fr: `## Une API, c'est un guichet

Imaginez un restaurant. Vous ne descendez pas en cuisine : vous passez commande au serveur, qui transmet à la cuisine puis vous rapporte le plat. Une **API** (interface de programmation) joue ce rôle de serveur entre deux logiciels. L'un fait une demande, l'autre répond, et aucun n'a besoin de connaître le fonctionnement interne de l'autre.

Quand votre site affiche la météo, quand votre boutique en ligne confirme un paiement ou quand votre CRM reçoit un nouveau contact depuis un formulaire, une API est presque toujours derrière.

## Que veut dire REST

**REST** est un style de conception d'API très répandu. Il repose sur des règles simples :

- chaque chose manipulée (un client, une commande, un article) est une **ressource** avec une adresse précise, par exemple \`/clients/42\` ;
- on agit sur la ressource avec un petit nombre de verbes HTTP : **GET** pour lire, **POST** pour créer, **PUT** ou **PATCH** pour modifier, **DELETE** pour supprimer ;
- les échanges se font en général au format **JSON**, un texte structuré lisible par les humains comme par les machines ;
- chaque demande est **indépendante** : le serveur ne garde pas en mémoire la conversation précédente.

## Un exemple concret

Votre application mobile veut afficher la liste des commandes d'un client. Elle envoie une demande GET à l'adresse \`/clients/42/commandes\`. Le serveur vérifie que l'utilisateur est bien connecté et autorisé, interroge la base de données, puis renvoie une réponse JSON contenant les commandes. L'application n'a plus qu'à les afficher.

Le même serveur peut alimenter un site web, une application Android et un tableau de bord interne, sans écrire trois fois la logique métier. C'est l'un des principaux intérêts d'une API : **un seul cerveau, plusieurs écrans**.

## Les codes de réponse à connaître

Chaque réponse porte un code qui dit comment la demande s'est passée :

- **200** : tout va bien ;
- **201** : la ressource a bien été créée ;
- **400** : la demande est mal formée ;
- **401** : l'utilisateur n'est pas identifié ;
- **403** : il est identifié mais n'a pas le droit ;
- **404** : la ressource n'existe pas ;
- **500** : le serveur a rencontré une erreur.

Ces codes permettent de diagnostiquer rapidement un problème, même sans lire le code.

## Pourquoi une API compte pour votre entreprise

- **Relier vos outils.** Une API permet de synchroniser votre CRM, votre comptabilité, votre boutique et votre messagerie au lieu de ressaisir les mêmes données.
- **Préparer l'avenir.** Si vous ajoutez plus tard une application mobile ou un partenaire externe, l'API existe déjà.
- **Automatiser.** Beaucoup d'automatisations consistent à appeler des API les unes après les autres.
- **Garder le contrôle.** Vous décidez qui accède à quoi, et vous pouvez retirer un accès sans toucher au reste.

## Ce qui fait une bonne API

Une API bien conçue est **cohérente** : mêmes conventions de nommage partout, mêmes formats d'erreur, mêmes règles de pagination. Elle est **documentée**, car personne ne devine ce qu'elle attend. Elle est **sécurisée** : authentification, droits vérifiés côté serveur, limitation du nombre de demandes. Et elle est **versionnée** (par exemple \`/v1/\`), pour pouvoir évoluer sans casser les applications existantes.

## Les erreurs fréquentes

- exposer trop de données dans les réponses, y compris des champs internes ;
- oublier de vérifier les droits sur chaque ressource, pas seulement à la connexion ;
- renvoyer des messages d'erreur vagues, impossibles à exploiter ;
- ne pas prévoir de limite de débit, ce qui laisse la porte ouverte aux abus.

## Exemple complet : une demande et sa réponse

Voici ce que l'application mobile envoie, puis ce que le serveur renvoie. C'est volontairement simple, mais c'est la structure réelle d'une API REST.

La demande :

\`\`\`http
GET /clients/42/commandes?statut=payee&page=1 HTTP/1.1
Host: api.exemple.com
Authorization: Bearer eyJhbGciOi...
Accept: application/json
\`\`\`

La réponse :

\`\`\`json
{
  "page": 1,
  "total": 2,
  "commandes": [
    { "id": 1201, "montant": 89.9, "statut": "payee", "date": "2026-11-28" },
    { "id": 1187, "montant": 34.0, "statut": "payee", "date": "2026-11-12" }
  ]
}
\`\`\`

On y retrouve les quatre ingrédients : l'**adresse** de la ressource, le **verbe** (GET), l'**identification** de l'utilisateur (le jeton dans l'en-tête Authorization) et une réponse en **JSON**. Les paramètres \`statut\` et \`page\` filtrent et découpent le résultat, ce qui évite d'envoyer des milliers de lignes d'un coup.

## Tester une API en deux minutes

Vous n'avez pas besoin d'être développeur pour constater qu'une API répond. Dans un terminal, la commande suivante interroge un service public et affiche le code de réponse :

\`\`\`bash
curl -i https://api.github.com/users/octocat
\`\`\`

Vous verrez en première ligne \`HTTP/2 200\`, puis des informations au format JSON. Des outils graphiques comme Postman ou Bruno permettent de faire la même chose en cliquant. Quand un prestataire vous livre une API, demandez-lui une collection de requêtes prête à l'emploi : vous pourrez vérifier vous-même que chaque fonction répond.

## Les questions à poser à votre prestataire

- La documentation de l'API est-elle livrée (liste des adresses, exemples de demandes et de réponses) ?
- Comment les utilisateurs sont-ils identifiés : jeton, clé d'API, session ?
- Existe-t-il une limite de requêtes par minute, et que se passe-t-il au-delà ?
- Les erreurs renvoient-elles un code et un message exploitables ?
- Comment l'API évoluera-t-elle sans casser l'application mobile déjà installée (versions \`/v1\`, \`/v2\`) ?

## Faut-il une API pour votre projet ?

Dès que votre application doit parler à une autre (mobile, CRM, paiement, partenaire), la réponse est oui. Pour un simple site vitrine, ce n'est pas nécessaire. Si vous hésitez, décrivez votre besoin depuis la page Contact : je vous dirai ce qui est utile et ce qui ne l'est pas.`
		}
	},
	{
		slug: 'wordpress-ou-developpement-sur-mesure',
		image: '/images/blog/wordpress-ou-developpement-sur-mesure.jpg',
		tags: ['Web Development', 'Architecture', 'Business'],
		readTime: 6,
		date: '2026-12-04T08:10:00.000Z',
		title: { fr: 'WordPress ou développement sur mesure : comment choisir ?' },
		excerpt: { fr: "Ni l'un ni l'autre n'est meilleur dans l'absolu. Voici les critères concrets pour choisir entre un site WordPress et une application développée sur mesure." },
		content: {
			fr: `## Deux outils pour deux besoins

La question revient dans presque chaque premier échange : « Vaut-il mieux WordPress ou un site sur mesure ? » La réponse honnête est que **cela dépend de ce que le site doit faire**. WordPress est un excellent outil pour certains projets et un mauvais choix pour d'autres. Le développement sur mesure est parfois indispensable, parfois du gaspillage.

## Quand WordPress est le bon choix

WordPress est un système de gestion de contenu : on publie des pages et des articles sans écrire de code. Il convient bien quand :

- vous avez besoin d'un **site vitrine ou d'un blog** à mettre en ligne vite ;
- votre équipe veut **modifier elle-même les contenus** sans passer par un développeur ;
- votre budget est serré et le besoin standard ;
- des extensions existantes couvrent déjà ce que vous voulez (formulaire, agenda, boutique simple).

Son avantage principal est l'écosystème : des milliers de thèmes et d'extensions, et beaucoup de personnes capables d'intervenir dessus.

## Quand le sur-mesure s'impose

Le développement sur mesure consiste à construire l'application autour de votre process, avec un framework comme Laravel, Node.js ou SvelteKit. Il devient pertinent quand :

- votre activité a des **règles métier spécifiques** (tarification complexe, workflow de validation, rôles multiples) ;
- le projet est une **application** et non un site : espace client, plateforme de formation, back-office, tableau de bord ;
- vous devez **intégrer des outils** (CRM, téléphonie, paiement, ERP) de façon fine ;
- vous attendez de la **performance** et du contrôle sur la sécurité ;
- l'outil doit évoluer longtemps sans être limité par des extensions tierces.

## Comparer sur six critères

- **Délai** : WordPress est plus rapide pour un besoin standard ; le sur-mesure demande un cadrage.
- **Coût initial** : plus bas avec WordPress ; plus élevé sur mesure, mais il correspond exactement à votre besoin.
- **Coût dans le temps** : WordPress implique des mises à jour régulières du cœur, des thèmes et des extensions ; le sur-mesure implique de la maintenance, mais avec moins de dépendances.
- **Flexibilité** : limitée par les extensions pour WordPress, quasi totale sur mesure.
- **Sécurité** : le risque de WordPress vient surtout des extensions non mises à jour ; un code sur mesure bien conçu expose moins de surface, à condition d'être maintenu.
- **Propriété** : dans les deux cas, exigez l'accès au code, à l'hébergement et aux comptes.

## Le piège de l'empilement d'extensions

Beaucoup de sites WordPress deviennent lents et fragiles parce qu'on a ajouté une extension par fonctionnalité. Chacune est une dépendance à mettre à jour, un risque de conflit et un ralentissement potentiel. Si votre cahier des charges se résume à « WordPress plus quinze extensions pour imiter une application », c'est souvent le signe qu'un développement sur mesure serait plus sain.

## Et le compromis ?

Il existe des solutions intermédiaires : un site WordPress ou un CMS headless pour les contenus, couplé à une application sur mesure pour la partie métier. Cela garde la facilité de publication tout en offrant de la flexibilité là où elle compte.

## Comment décider

Posez-vous ces questions :

- Mes visiteurs vont-ils surtout **lire** ou aussi **agir** (réserver, payer, se connecter, suivre un dossier) ?
- Mon besoin existe-t-il déjà sous forme d'extension fiable ?
- Qui va faire évoluer le site, et à quelle fréquence ?
- Quelles données sensibles vais-je manipuler ?

Si vos réponses penchent vers la lecture, la rapidité et un besoin standard, WordPress suffit. Si elles penchent vers l'action, l'intégration et le long terme, le sur-mesure se justifie.

## Un scénario pour trancher

Prenons trois situations réelles que l'on rencontre souvent.

- **Un cabinet médical qui veut présenter ses horaires, son équipe et prendre des rendez-vous par un formulaire.** WordPress convient : le contenu change peu, un thème et deux extensions suffisent, le coût reste faible.
- **Une école qui veut gérer des inscriptions, des paiements échelonnés et un espace parent.** Les règles métier sont spécifiques : un développement sur mesure, ou une solution spécialisée, évitera l'empilement d'extensions fragiles.
- **Un commerçant qui veut vendre 40 produits en ligne.** WordPress avec une extension de boutique, ou une solution de e-commerce dédiée, est le bon point de départ. Le sur-mesure ne se justifie que si le catalogue ou la logique de prix sort de l'ordinaire.

Posez-vous cette question : « Mon besoin ressemble-t-il à ce que des milliers d'autres sites font déjà ? » Si oui, partez sur un outil existant. Sinon, regardez du côté du sur-mesure.

## En résumé

Choisissez l'outil le plus simple qui couvre réellement votre besoin. Si vous hésitez, décrivez votre projet depuis la page Contact : je vous dirai honnêtement si un site WordPress suffit ou si une application sur mesure vaut l'investissement.`
		}
	},
	{
		slug: 'choisir-base-de-donnees-mysql-mongodb',
		image: '/images/blog/choisir-base-de-donnees-mysql-mongodb.jpg',
		tags: ['Backend', 'Architecture', 'Web Development'],
		readTime: 6,
		date: '2026-12-04T08:20:00.000Z',
		title: { fr: 'MySQL ou MongoDB : quelle base de données choisir pour votre application ?' },
		excerpt: { fr: "Base relationnelle ou base documentaire ? Les critères concrets pour choisir selon la forme de vos données, vos besoins de cohérence et l'évolution du projet." },
		content: {
			fr: `## La base de données, fondation du projet

La base de données conserve tout ce qui compte : clients, commandes, contenus, historiques. Changer de base en cours de route coûte cher, donc le choix mérite un peu de réflexion. Les deux familles les plus courantes sont les bases **relationnelles** (MySQL, PostgreSQL) et les bases **documentaires** (MongoDB). J'ai utilisé les deux selon les projets : aucune n'est supérieure, elles répondent à des formes de données différentes.

## Le modèle relationnel : des tableaux reliés entre eux

Une base comme MySQL organise les données en **tables** (comme des feuilles de calcul) reliées par des clés. Une table de clients, une table de commandes, et un lien qui dit à quel client appartient chaque commande. Le langage SQL permet d'interroger ces liens avec précision.

Points forts :

- une **structure stricte** : chaque colonne a un type, ce qui évite les données incohérentes ;
- des **transactions** fiables : un virement ou une commande se fait entièrement ou pas du tout ;
- des **jointures** puissantes pour croiser les données (chiffre d'affaires par client et par mois, par exemple) ;
- un écosystème mûr et des outils de reporting très répandus.

## Le modèle documentaire : des documents souples

MongoDB stocke des **documents** JSON dans des collections. Un document peut contenir des listes et des sous-objets : une commande avec ses lignes, son adresse et son historique, le tout au même endroit.

Points forts :

- un **schéma flexible** : on peut ajouter un champ sans migration lourde ;
- des données **naturellement imbriquées** lues en une seule requête ;
- une bonne adéquation avec des contenus hétérogènes (articles, journaux d'événements, profils variés) ;
- une montée en charge horizontale facilitée.

## Comment choisir selon votre projet

Choisissez plutôt le **relationnel** quand :

- vos données sont très structurées et fortement liées (comptabilité, stock, facturation, RH) ;
- l'intégrité est critique et vous avez besoin de transactions solides ;
- vous ferez beaucoup de rapports et de croisements.

Choisissez plutôt le **documentaire** quand :

- la forme des données varie d'un enregistrement à l'autre ;
- vous stockez des événements, des journaux, des contenus ou des profils évolutifs ;
- vous itérez vite sur le modèle de données au début du projet.

## Les idées reçues

- **« MongoDB n'a pas de schéma, donc pas besoin de réfléchir. »** Faux : sans discipline, les données deviennent vite incohérentes. Un schéma existe toujours, qu'il soit écrit ou non.
- **« SQL est dépassé. »** Faux : c'est la solution la plus adaptée à une grande partie des applications d'entreprise.
- **« MongoDB est toujours plus rapide. »** Cela dépend entièrement des requêtes et des index. Une base mal indexée est lente, quelle qu'elle soit.

## On peut aussi combiner

Rien n'oblige à n'en choisir qu'une. Une application peut garder ses données transactionnelles dans MySQL et utiliser MongoDB pour des journaux ou des contenus flexibles. Cette approche ajoute de la complexité : elle se justifie quand chaque base règle un vrai problème.

## Trois conseils quel que soit le choix

- **Indexez ce que vous cherchez souvent.** C'est l'optimisation la plus rentable.
- **Sauvegardez et testez la restauration.** Une sauvegarde jamais restaurée n'est qu'une hypothèse.
- **Mesurez avant d'optimiser.** Repérez les requêtes lentes avant de changer l'architecture.

## Un même exemple, modélisé de deux façons

Prenons une commande avec son client et deux produits. Voici comment elle se représente dans chaque modèle.

En relationnel (MySQL), trois tables liées par des identifiants :

\`\`\`sql
SELECT c.nom, p.libelle, l.quantite
FROM commandes o
JOIN clients c ON c.id = o.client_id
JOIN lignes l ON l.commande_id = o.id
JOIN produits p ON p.id = l.produit_id
WHERE o.id = 1201;
\`\`\`

En documentaire (MongoDB), un seul document qui contient tout :

\`\`\`json
{
  "_id": 1201,
  "client": { "nom": "A. Martin" },
  "lignes": [
    { "produit": "Clavier", "quantite": 1 },
    { "produit": "Souris", "quantite": 2 }
  ]
}
\`\`\`

Le premier évite de dupliquer les données et garantit leur cohérence. Le second lit tout en une seule opération et s'adapte facilement quand la structure change. Aucun n'est meilleur dans l'absolu : si vos données sont fortement reliées (comptabilité, stocks), le relationnel est plus sûr. Si chaque élément est autonome et varie beaucoup (contenus, profils), le documentaire est plus souple.

## En résumé

Partez de la forme de vos données et de vos exigences de cohérence, pas de la mode du moment. Si vous hésitez pour votre projet, expliquez-le-moi depuis la page Contact et nous choisirons ensemble la base la plus adaptée.`
		}
	},
	{
		slug: 'securiser-application-web-10-reflexes',
		image: '/images/blog/securiser-application-web-10-reflexes.jpg',
		tags: ['Backend', 'Best Practices', 'Web Development'],
		readTime: 7,
		date: '2026-12-04T08:30:00.000Z',
		title: { fr: 'Sécuriser une application web : 10 réflexes essentiels' },
		excerpt: { fr: "Mots de passe, droits d'accès, injections, mises à jour, sauvegardes : les dix bases de sécurité à vérifier sur toute application web avant la mise en ligne." },
		content: {
			fr: `## La sécurité n'est pas une option

Une application web est exposée à Internet dès sa mise en ligne. Des robots scannent en permanence les sites à la recherche de failles connues, sans se soucier de la taille de l'entreprise. Bonne nouvelle : la plupart des incidents viennent de défauts courants et évitables. Voici dix réflexes à appliquer sur tout projet.

## 1. Forcer HTTPS partout

Toutes les pages doivent être servies en HTTPS, avec redirection automatique depuis HTTP. Cela chiffre les échanges et protège les mots de passe et les sessions contre l'interception.

## 2. Ne jamais stocker un mot de passe en clair

Un mot de passe se stocke sous forme de **hachage** avec un algorithme conçu pour cela (bcrypt, Argon2). Si la base fuit, les mots de passe ne sont pas lisibles. Ajoutez des règles de longueur raisonnables et, pour les comptes sensibles, une authentification à deux facteurs.

## 3. Vérifier les droits côté serveur

Masquer un bouton dans l'interface ne protège rien : n'importe qui peut appeler l'API directement. Chaque requête doit vérifier **côté serveur** que l'utilisateur a le droit d'accéder à cette ressource précise. L'oubli le plus courant est de vérifier la connexion mais pas l'appartenance : l'utilisateur A ne doit pas pouvoir lire la commande de l'utilisateur B en changeant un numéro dans l'adresse.

## 4. Se protéger des injections

L'injection SQL consiste à glisser du code malveillant dans un champ de formulaire. La parade est simple : utiliser des **requêtes préparées** ou un ORM, et ne jamais construire une requête en collant du texte venu de l'utilisateur.

## 5. Se protéger du XSS

Le XSS (cross-site scripting) permet d'injecter du JavaScript dans vos pages. Les frameworks modernes échappent le contenu par défaut ; le danger apparaît quand on affiche du HTML brut venu de l'utilisateur. Nettoyez ce contenu et utilisez une politique de sécurité du contenu (CSP) quand c'est possible.

## 6. Protéger les formulaires et les sessions

- cookies de session en \`HttpOnly\`, \`Secure\` et \`SameSite\` ;
- protection contre le CSRF sur les actions qui modifient des données ;
- limitation du nombre de tentatives de connexion pour freiner la force brute.

## 7. Valider toutes les entrées

Tout ce qui vient de l'extérieur est suspect : formulaires, paramètres d'adresse, fichiers téléversés. Validez le type, la taille et le format côté serveur. Pour les fichiers, vérifiez le type réel, limitez la taille et ne les exécutez jamais.

## 8. Garder les dépendances à jour

Beaucoup de failles viennent de bibliothèques anciennes. Mettez à jour régulièrement, surveillez les alertes de sécurité de vos outils de gestion de paquets, et supprimez les dépendances inutiles : moins de code, moins de surface d'attaque.

## 9. Protéger les secrets

Clés d'API, mots de passe de base de données et jetons ne doivent **jamais** apparaître dans le code source ni dans un dépôt public. Utilisez des variables d'environnement, limitez les droits de chaque clé et changez-les si vous avez un doute.

## 10. Sauvegarder et pouvoir restaurer

Même bien protégé, un système peut tomber en panne ou être attaqué. Faites des **sauvegardes automatiques**, stockées ailleurs que sur le serveur principal, et **testez la restauration** de temps en temps. Prévoyez aussi des journaux pour comprendre ce qui s'est passé.

## Un mot sur les données personnelles

Si votre application collecte des données de personnes, des obligations légales s'appliquent (selon les pays : RGPD en Europe, lois nationales ailleurs). Collectez le minimum nécessaire, informez les utilisateurs et gardez les données le moins longtemps possible. Une politique de confidentialité claire est un minimum.

## Checklist avant la mise en ligne

- HTTPS actif et redirections en place ;
- mots de passe hachés, droits vérifiés côté serveur ;
- entrées validées, requêtes préparées ;
- dépendances à jour, secrets hors du code ;
- sauvegardes automatiques et restauration testée.

## Deux exemples de code à connaître

Les deux failles les plus répandues tiennent en quelques lignes. Voici le mauvais réflexe, puis le bon.

Une injection SQL par concaténation, à éviter :

\`\`\`js
// Dangereux : un utilisateur peut écrire du SQL dans "email"
db.query("SELECT * FROM users WHERE email = '" + email + "'");
\`\`\`

La même requête paramétrée, sûre :

\`\`\`js
db.query('SELECT * FROM users WHERE email = ?', [email]);
\`\`\`

Et pour les mots de passe, on ne stocke jamais le texte lui-même, seulement son empreinte calculée avec un algorithme lent et conçu pour cela :

\`\`\`js
const hash = await bcrypt.hash(motDePasse, 12);
// plus tard, à la connexion :
const ok = await bcrypt.compare(motDePasseSaisi, hash);
\`\`\`

Ces trois lignes bloquent à elles seules une grande partie des attaques courantes. Le reste de la liste ci-dessus complète la protection : aucune mesure ne suffit seule.

## En résumé

La sécurité repose sur beaucoup de petites habitudes plutôt que sur un outil miracle. Si vous voulez faire vérifier une application existante ou en construire une nouvelle avec ces bases dès le départ, écrivez-moi depuis la page Contact.`
		}
	},
	{
		slug: 'accelerer-site-web-core-web-vitals',
		image: '/images/blog/accelerer-site-web-core-web-vitals.jpg',
		tags: ['Web Development', 'Best Practices', 'Programming'],
		readTime: 7,
		date: '2026-12-04T08:40:00.000Z',
		title: { fr: 'Comment accélérer votre site web : Core Web Vitals et bonnes pratiques' },
		excerpt: { fr: "Un site lent fait fuir les visiteurs et pèse sur le référencement. Voici les indicateurs à surveiller et les actions qui améliorent réellement la vitesse." },
		content: {
			fr: `## Pourquoi la vitesse compte

Quand une page met trop de temps à s'afficher, une partie des visiteurs repart avant même de l'avoir vue. Google tient aussi compte de l'expérience de chargement dans son classement. La vitesse n'est donc pas qu'un confort technique : elle touche directement les contacts, les ventes et la visibilité.

## Les Core Web Vitals en clair

Google résume l'expérience de page avec trois indicateurs :

- **LCP (Largest Contentful Paint)** : le temps d'affichage du plus gros élément visible, souvent une image ou un titre. Il mesure la sensation de « la page est chargée » ;
- **INP (Interaction to Next Paint)** : la réactivité quand on clique ou on tape. Une valeur élevée donne l'impression d'un site qui rame ;
- **CLS (Cumulative Layout Shift)** : la stabilité visuelle. Un CLS élevé, c'est quand le contenu saute pendant le chargement et qu'on clique au mauvais endroit.

Vous pouvez les mesurer gratuitement avec PageSpeed Insights ou Lighthouse, et suivre les données réelles dans la Search Console.

## 1. Optimiser les images

Les images sont souvent responsables de la majorité du poids d'une page. Les bonnes pratiques :

- utiliser des formats modernes comme **WebP** ou **AVIF** ;
- fournir plusieurs tailles et laisser le navigateur choisir (\`srcset\`) ;
- compresser sans perte visible ;
- charger en différé (\`loading="lazy"\`) les images hors écran, mais **pas** l'image principale du haut de page ;
- toujours indiquer la largeur et la hauteur, pour éviter les sauts de mise en page.

## 2. Limiter le JavaScript

Chaque kilo-octet de JavaScript doit être téléchargé, analysé et exécuté, ce qui pèse surtout sur les téléphones modestes. Pour alléger :

- supprimer les bibliothèques inutilisées ;
- découper le code pour ne charger que ce dont chaque page a besoin ;
- retarder les scripts non essentiels (statistiques, widgets, publicités) ;
- privilégier le **rendu côté serveur**, qui affiche le contenu avant même que le JavaScript soit chargé.

## 3. Soigner l'hébergement et le cache

- servir les fichiers statiques depuis un **CDN**, proche de vos visiteurs ;
- activer la **compression** (Brotli ou gzip) ;
- configurer des en-têtes de **cache** longs pour les fichiers qui ne changent pas ;
- choisir un hébergeur dont le temps de réponse initial (TTFB) est bon.

## 4. Optimiser les polices

Les polices web retardent parfois l'affichage du texte. Limitez le nombre de variantes, hébergez-les vous-même quand c'est possible, utilisez \`font-display: swap\` et ne chargez que les caractères utiles.

## 5. Éviter les sauts de mise en page

Réservez la place des images, des publicités et des bandeaux avant leur chargement. Évitez d'insérer du contenu au-dessus de ce que l'utilisateur est déjà en train de lire.

## 6. Soigner la base de données

Pour un site dynamique, une requête lente ralentit toute la page. Ajoutez des index sur les colonnes recherchées, évitez de charger plus de données que nécessaire et mettez en cache les résultats coûteux qui changent peu.

## Une méthode simple

1. **Mesurez** les pages importantes avant de toucher à quoi que ce soit.
2. **Corrigez** d'abord ce qui pèse le plus (souvent les images, puis le JavaScript).
3. **Mesurez à nouveau** et gardez une trace.
4. **Surveillez** dans la durée : une page rapide peut redevenir lente après quelques ajouts.

## Les pièges classiques

- installer un plugin « d'optimisation » qui en ajoute d'autres ;
- optimiser uniquement pour l'ordinateur et oublier le mobile ;
- charger dix scripts de suivi qui ralentissent la page plus que le contenu ;
- viser le score parfait au détriment de l'expérience réelle.

## Un exemple de gain mesuré avec une image

Les images sont la première cause de lenteur. Voici un cas typique, avec des chiffres d'ordre de grandeur, pas une mesure sur un site précis.

- Photo d'origine d'un appareil : 4000 x 3000 pixels, environ 4 Mo.
- Redimensionnée à la largeur réellement affichée (1200 pixels) : environ 600 Ko.
- Convertie au format WebP : environ 150 Ko.
- Chargée en différé quand elle n'est pas visible : elle ne bloque plus l'affichage initial.

Le code correspondant est court :

\`\`\`html
<img src="/photo-1200.webp" width="1200" height="800"
     alt="Équipe au travail" loading="lazy" />
\`\`\`

Les attributs width et height réservent la place et évitent les sauts de mise en page, ce qui améliore le score CLS. Pour vérifier vos propres pages, ouvrez PageSpeed Insights, entrez l'adresse du site, et traitez d'abord la recommandation qui annonce le plus gros gain.

## En résumé

Une grande partie des gains vient de quelques actions simples : images allégées, JavaScript réduit, bon cache et rendu côté serveur. Si votre site est lent et que vous voulez un audit avec des actions priorisées, écrivez-moi depuis la page Contact.`
		}
	},
	{
		slug: 'cahier-des-charges-projet-web',
		image: '/images/blog/cahier-des-charges-projet-web.jpg',
		tags: ['Project Management', 'Business', 'Web Development'],
		readTime: 6,
		date: '2026-12-04T08:50:00.000Z',
		title: { fr: 'Comment rédiger un cahier des charges pour un projet web' },
		excerpt: { fr: "Un bon cahier des charges évite les malentendus, les retards et les dépassements de budget. Voici les rubriques à remplir et les erreurs à éviter." },
		content: {
			fr: `## Pourquoi écrire un cahier des charges

La plupart des conflits sur les projets web viennent d'un décalage entre ce que le client imaginait et ce que le prestataire a compris. Un cahier des charges met tout par écrit : il sert de référence commune pour estimer, développer, tester et accepter le travail. Il n'a pas besoin d'être long ni technique, il doit être **clair**.

## 1. Présenter le contexte et l'objectif

Commencez par répondre à quelques questions simples :

- qui êtes-vous et que fait votre entreprise ?
- quel problème le projet doit-il résoudre ?
- à quoi verrez-vous que le projet est réussi (plus de demandes de devis, gain de temps, moins d'erreurs) ?

Un objectif mesurable aide à trancher les débats plus tard : « réduire de moitié le temps de saisie » est plus utile que « moderniser nos outils ».

## 2. Décrire les utilisateurs

Listez les types d'utilisateurs : visiteurs, clients connectés, employés, administrateurs. Pour chacun, indiquez ce qu'il doit pouvoir faire. C'est la base des **rôles et des droits d'accès**, souvent sous-estimés.

## 3. Lister les fonctionnalités par priorité

Rédigez les fonctionnalités sous forme d'actions : « le client peut suivre l'état de sa commande », « l'administrateur peut exporter la liste en Excel ». Classez-les en trois groupes :

- **indispensable** pour la première version ;
- **utile** mais pouvant attendre ;
- **plus tard**, pour une évolution future.

Cette hiérarchie permet de lancer plus vite et de maîtriser le budget.

## 4. Préciser les contraintes

- **Techniques** : outils existants à connecter (CRM, paiement, comptabilité), navigateurs à supporter, langues ;
- **Légales** : données personnelles, mentions légales, accessibilité ;
- **Visuelles** : charte graphique existante, logo, exemples de sites que vous aimez ;
- **Organisationnelles** : qui valide, qui fournit les contenus, quelles dates comptent.

## 5. Prévoir les contenus et les données

Un site livré sans textes ni images prend du retard. Précisez qui fournit les contenus, dans quel format et à quelle date. Si des données existantes doivent être reprises (clients, produits), indiquez leur format et leur qualité : une migration de données sale est un coût caché fréquent.

## 6. Définir l'acceptation

Décrivez comment vous vérifierez que le travail est terminé : une liste de scénarios à tester, un environnement de recette, une période de retours. Précisez aussi ce qui est inclus après la livraison : correction de bugs, formation, documentation, support.

## 7. Fixer le calendrier et le budget

Indiquez la date souhaitée de mise en ligne et les jalons importants (validation des maquettes, version de test, livraison). Si vous avez une fourchette de budget, partagez-la : elle permet au prestataire de proposer une solution adaptée plutôt que de deviner.

## Les erreurs fréquentes

- **Rester trop vague** : « un site moderne et intuitif » ne veut rien dire pour un devis ;
- **Tout vouloir dans la première version**, ce qui gonfle délais et coûts ;
- **Oublier l'administration** : qui modifiera les contenus après la livraison ?
- **Ne pas écrire les règles métier** (remises, statuts, validations) qui sont pourtant le cœur du projet ;
- **Laisser les changements entrer sans trace** : toute modification doit être notée et chiffrée.

## Un plan simple à copier

1. Contexte et objectifs
2. Utilisateurs et rôles
3. Fonctionnalités classées par priorité
4. Contraintes techniques, légales, visuelles
5. Contenus et données
6. Critères d'acceptation et support
7. Calendrier et budget

## Un modèle à copier pour les fonctionnalités

Voici comment décrire une fonctionnalité de façon exploitable. Chaque ligne suit le même format.

\`\`\`text
Fonction : Réserver un créneau
Qui : le client connecté
Priorité : indispensable
Description : le client choisit une date libre et confirme.
Règles : pas de réservation moins de 24 h à l'avance ; un client a au plus 2 réservations actives.
Résultat attendu : e-mail de confirmation envoyé, créneau marqué comme pris.
Test d'acceptation : je réserve, je reçois l'e-mail, le créneau disparaît des disponibilités.
\`\`\`

La ligne **Test d'acceptation** est la plus précieuse : elle dit comment vous saurez que la fonction est terminée, et évite les discussions en fin de projet. Quinze fonctions décrites ainsi valent mieux qu'un document de cinquante pages vague. Commencez par les trois fonctions les plus importantes : le reste se précise en avançant.

## En résumé

Quelques pages bien pensées valent mieux qu'un document interminable. Si vous n'avez pas le temps de tout rédiger, décrivez votre besoin en quelques lignes depuis la page Contact : je vous poserai les questions utiles et je vous renverrai un résumé écrit du périmètre.`
		}
	}
];
