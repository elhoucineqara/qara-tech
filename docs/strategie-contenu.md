# Stratégie de contenu — elhoucineqara.com

Objectif : attirer des visiteurs qualifiés (clients potentiels) depuis Google et les IA, et réunir les conditions d'acceptation de Google AdSense.

## 1. Identité

| Élément | Choix |
|---|---|
| Nom de marque | **El Houcine QARA** (plus de « QARATECH ») |
| Domaine | elhoucineqara.com |
| Logo | Logo « Q » avec toque et balise </> (`static/images/logo-full.webp`, emblème : `logo-emblem.png`) |
| Accroche | « Développeur Full Stack au Maroc — plateformes web, e-learning et centres d'appels » |
| Image de partage | `static/images/og-image.jpg` (1200×630) |

Utiliser exactement le même nom, la même photo et la même accroche sur LinkedIn, GitHub, Malt, Upwork et Google Business Profile : c'est ce qui permet à Google et aux IA de relier tous ces profils à une seule personne.

## 2. Piliers de contenu

1. **Développement web sur mesure** — choix techniques, coûts, méthode (clients qui préparent un projet).
2. **E-learning / LMS** — expertise démontrée par Dar Al-Ilm.
3. **Centres d'appels et IA appliquée** — expertise démontrée par HARX.
4. **Freelance et gestion de projet** — rassurer les clients qui hésitent à confier un projet.

## 3. Articles déjà rédigés (à publier)

Publiés en FR et EN par `node scripts/seed-seo-articles.js` :

| Slug | Requête visée |
|---|---|
| `laravel-vs-nodejs-backend` | laravel ou node.js, quel backend choisir |
| `build-elearning-platform-lms-guide` | créer une plateforme e-learning, développer un LMS |
| `how-to-hire-freelance-web-developer` | choisir un développeur web freelance |

## 4. Calendrier des 3 prochains mois (2 articles / mois)

| Mois | Article | Requête visée |
|---|---|---|
| Janvier | Combien coûte une application web sur mesure ? (fourchettes et facteurs de prix) | prix création application web Maroc |
| Janvier | Étude de cas : comment j'ai conçu la plateforme Dar Al-Ilm | étude de cas LMS |
| Février | L'IA dans un centre d'appels : cas d'usage concrets | ia centre d'appel |
| Février | Site vitrine, e-commerce ou application : que choisir pour son activité ? | quel site web pour mon entreprise |
| Mars | SvelteKit vs Next.js en 2027 | sveltekit vs nextjs |
| Mars | Checklist sécurité pour une application web (RGPD / loi 09-08) | sécurité application web checklist |

Règles pour chaque article :
- au moins 800 mots, sur un sujet que vous maîtrisez vraiment ;
- un titre qui reprend la question telle qu'on la tape dans Google ;
- une réponse directe dans les 2–3 premières phrases (c'est ce que reprennent Google et les IA) ;
- des intertitres clairs, des listes, un exemple tiré de vos projets ;
- une conclusion qui renvoie vers la page Contact ;
- le partager sur LinkedIn le jour de la publication.

## 5. Checklist Google AdSense

- [x] `ads.txt` en ligne
- [x] Code AdSense sur toutes les pages
- [x] Politique de confidentialité (`/privacy`) liée dans le pied de page
- [x] Script tiers inconnu (`emrld.ltd`) supprimé
- [x] Emplacement d'annonce factice supprimé (laisser les **annonces automatiques** d'AdSense placer les annonces)
- [ ] Activer le **message RGPD** : AdSense → Confidentialité et messages → RGPD
- [ ] Publier les 3 articles longs (`node scripts/seed-seo-articles.js`)
- [ ] Revoir ou dépublier les anciens articles courts (2024) : un contenu trop mince est la première cause de refus
- [ ] Ajouter `elhoucineqara.com` dans AdSense → Sites, puis demander l'examen

## 6. Suivi

- Search Console : clics, requêtes, pages indexées (chaque mois).
- Google Analytics : pages les plus lues, messages de contact.
- Ajuster le calendrier selon les requêtes qui apparaissent dans Search Console.
