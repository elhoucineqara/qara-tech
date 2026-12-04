import { services, type Service } from './site';

/**
 * Local landing pages: /fr/services/{service}/{city}.
 * Every page combines a real city description, the sectors that matter in that city,
 * and a concrete use case of the service for each of those sectors.
 */
export interface Sector {
	id: string;
	label: string;
	/** Typical needs of the sector (used to describe concrete use cases). */
	needs: [string, string, string];
	/** Typical training topics (used for the e-learning service). */
	training: string;
}

export const sectors: Record<string, Sector> = {
	commerce: {
		id: 'commerce',
		label: 'commerce et distribution',
		needs: ['le catalogue produits et les commandes en ligne', 'la gestion des stocks et des fournisseurs', 'le suivi des clients et la fidélisation'],
		training: "l'accueil client et les techniques de vente"
	},
	entreprises: {
		id: 'entreprises',
		label: 'services aux entreprises',
		needs: ['le suivi des dossiers clients', 'les devis et la facturation', 'les tableaux de bord de pilotage'],
		training: "les procédures internes et l'intégration des nouveaux collaborateurs"
	},
	logistique: {
		id: 'logistique',
		label: 'logistique et transport',
		needs: ['le suivi des expéditions', 'la planification des tournées et des transporteurs', "l'échange de données avec les clients"],
		training: "la sécurité et les procédures d'entrepôt"
	},
	immobilier: {
		id: 'immobilier',
		label: 'immobilier',
		needs: ['le catalogue de biens et la recherche', 'les demandes de visite', 'le suivi des mandats et des clients'],
		training: 'la réglementation et les techniques de vente immobilière'
	},
	'relation-client': {
		id: 'relation-client',
		label: 'relation client et centres d’appels',
		needs: ['la distribution des appels et des tickets', 'le suivi des indicateurs des agents', 'la synchronisation avec le CRM'],
		training: "les scripts d'appel et la qualité de service"
	},
	formation: {
		id: 'formation',
		label: 'formation et enseignement',
		needs: ["l'inscription et le suivi des apprenants", 'le catalogue de cours et les plannings', 'les évaluations et les attestations'],
		training: 'des contenus pédagogiques multilingues'
	},
	tourisme: {
		id: 'tourisme',
		label: 'tourisme et hôtellerie',
		needs: ['les réservations en ligne', 'la gestion des disponibilités et des tarifs', 'les avis et la relation avec les clients'],
		training: "l'accueil des clients et les règles d'hygiène"
	},
	industrie: {
		id: 'industrie',
		label: 'industrie',
		needs: ['le suivi de production', 'la gestion de la maintenance', 'les échanges avec les fournisseurs'],
		training: 'la sécurité et les gestes métiers'
	},
	agro: {
		id: 'agro',
		label: 'agriculture et agroalimentaire',
		needs: ['le suivi des récoltes et des lots', 'la traçabilité et le contrôle qualité', 'les commandes des distributeurs'],
		training: "les normes d'hygiène et de qualité"
	}
};

export interface City {
	slug: string;
	name: string;
	/** "à Casablanca", "à Fès"… */
	in: string;
	blurb: string;
	sectors: string[];
}

export const cities: City[] = [
	{ slug: 'casablanca', name: 'Casablanca', in: 'à Casablanca', blurb: "Casablanca, capitale économique du Maroc, concentre une grande partie des sièges d'entreprises, du commerce et de la logistique portuaire du pays.", sectors: ['commerce', 'entreprises', 'logistique'] },
	{ slug: 'rabat', name: 'Rabat', in: 'à Rabat', blurb: "Rabat, capitale administrative du Maroc, réunit les institutions publiques, de nombreuses universités et écoles, ainsi qu'un pôle de services aux entreprises.", sectors: ['formation', 'entreprises', 'relation-client'] },
	{ slug: 'marrakech', name: 'Marrakech', in: 'à Marrakech', blurb: "Marrakech est l'une des premières destinations touristiques du Maroc : hôtellerie, riads, restauration et commerce y occupent une place centrale.", sectors: ['tourisme', 'commerce', 'immobilier'] },
	{ slug: 'tanger', name: 'Tanger', in: 'à Tanger', blurb: "Tanger, au nord du Maroc, s'appuie sur le port de Tanger Med et ses zones industrielles, avec une forte activité de logistique et d'industrie.", sectors: ['logistique', 'industrie', 'relation-client'] },
	{ slug: 'fes', name: 'Fès', in: 'à Fès', blurb: "Fès, ville historique et universitaire, allie enseignement supérieur, artisanat et tourisme culturel.", sectors: ['formation', 'commerce', 'tourisme'] },
	{ slug: 'agadir', name: 'Agadir', in: 'à Agadir', blurb: "Agadir, sur la côte atlantique, vit du tourisme balnéaire, de l'agriculture et de la pêche.", sectors: ['tourisme', 'agro', 'commerce'] },
	{ slug: 'kenitra', name: 'Kénitra', in: 'à Kénitra', blurb: "Kénitra, dans la région Rabat-Salé-Kénitra, est connue pour son tissu industriel, notamment dans l'automobile, et pour son agriculture.", sectors: ['industrie', 'agro', 'logistique'] },
	{ slug: 'mohammedia', name: 'Mohammedia', in: 'à Mohammedia', blurb: "Mohammedia, entre Casablanca et Rabat, est une ville industrielle et portuaire.", sectors: ['industrie', 'logistique', 'commerce'] },
	{ slug: 'el-jadida', name: 'El Jadida', in: 'à El Jadida', blurb: "El Jadida accueille le complexe industriel de Jorf Lasfar, une université et une activité touristique et agricole.", sectors: ['industrie', 'formation', 'agro'] },
	{ slug: 'tetouan', name: 'Tétouan', in: 'à Tétouan', blurb: "Tétouan, au nord du Maroc, combine commerce, tourisme et activité industrielle.", sectors: ['commerce', 'tourisme', 'industrie'] },
	{ slug: 'bouznika', name: 'Bouznika', in: 'à Bouznika', blurb: "Bouznika, ville côtière entre Casablanca et Rabat, est ma ville de base : j'y travaille au quotidien avec des clients à distance.", sectors: ['tourisme', 'immobilier', 'commerce'] }
];

/** One concrete sentence describing what the service does for a sector. */
export function useCase(serviceSlug: string, s: Sector): string {
	const [n1, n2, n3] = s.needs;
	switch (serviceSlug) {
		case 'custom-web-applications':
			return `Une application web sur mesure peut regrouper ${n1}, ${n2} et ${n3} dans un seul outil, avec des droits d'accès par rôle.`;
		case 'elearning-lms-platforms':
			return `Une plateforme e-learning permet de former équipes et clients à distance sur ${s.training}, avec suivi de progression et attestations.`;
		case 'crm-call-center-integrations':
			return `Connecter un CRM comme Zoho CRM à vos autres outils permet d'automatiser ${n1} et de suivre ${n3} sans ressaisie.`;
		case 'ai-integration-automation':
			return `L'IA peut résumer des échanges, classer les demandes liées à ${n1}, proposer des réponses types ou extraire des données de documents, avec relecture humaine.`;
		case 'ecommerce-business-websites':
			return `Un site vitrine ou une boutique en ligne présente votre activité et ${n1}, avec des pages optimisées pour être trouvées sur Google dans votre ville.`;
		case 'mobile-applications':
			return `Une application mobile donne à vos équipes ou à vos clients un accès direct à ${n1} et à ${n2} depuis leur téléphone.`;
		default:
			return `Si votre outil actuel pour ${n1} est lent ou n'est plus maintenu, un audit repère les failles, les lenteurs et les corrections prioritaires.`;
	}
}

/** Questions answered on each local page. */
export function localFaq(service: Service, city: City) {
	const svc = service.title.fr.toLowerCase();
	const secs = city.sectors.map((id) => sectors[id].label);
	return [
		{
			q: `Travaillez-vous avec des clients ${city.in} ?`,
			a: `Oui. Le travail se fait à distance (visioconférence, e-mail, WhatsApp), ce qui permet de collaborer avec des entreprises ${city.in} sans déplacement. Les échanges sont possibles en français, en arabe et en anglais.`
		},
		{
			q: `Comment se déroule un projet « ${svc} » ${city.in} ?`,
			a: `Un premier échange gratuit permet de comprendre votre besoin, puis vous recevez une proposition écrite avec périmètre, délai et prix. Le développement se fait par itérations courtes avec des versions que vous testez, puis la mise en ligne, la documentation et une période de support.`
		},
		{
			q: `Quel budget prévoir pour « ${svc} » ${city.in} ?`,
			a: `Le prix dépend du périmètre (nombre de fonctionnalités, intégrations, volume de données). Je ne publie pas de tarif unique : après l'échange de découverte, vous recevez un devis écrit à prix fixe, sans surprise.`
		},
		{
			q: `Quels secteurs d'activité ${city.in} peuvent en bénéficier ?`,
			a: `${city.blurb} Les secteurs suivants y sont fréquents : ${secs.join(', ')}. Les cas d'usage ci-dessus montrent comment ce service s'applique à chacun.`
		}
	];
}

export const localServices = services;

/** Every local URL, used by the sitemap and internal links. */
export function localPaths(): string[] {
	const out: string[] = ['/fr/services'];
	for (const s of services) {
		out.push(`/services/${s.slug}`, `/fr/services/${s.slug}`);
		for (const c of cities) out.push(`/fr/services/${s.slug}/${c.slug}`);
	}
	return out;
}

export const findService = (slug: string) => services.find((s) => s.slug === slug);
export const findCity = (slug: string) => cities.find((c) => c.slug === slug);
