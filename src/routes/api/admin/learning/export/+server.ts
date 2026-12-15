import { ADMIN_COOKIE, verifyAdminToken } from '$lib/server/admin-auth';
import { csvResponse } from '$lib/server/csv';
import { getLearnStats } from '$lib/server/learn-stats';
import type { RequestHandler } from './$types';

export const GET: RequestHandler = async ({ cookies }) => {
	if (!verifyAdminToken(cookies.get(ADMIN_COOKIE))) return new Response('Unauthorized', { status: 401 });
	const stats = await getLearnStats(5000);
	return csvResponse(
		'apprenants',
		['Identifiant', 'Pays', 'Ville', 'Appareil', 'Navigateur', 'Système', 'Langue', 'Première visite', 'Dernière visite', 'Jours actifs', 'Événements', 'Leçons vues', 'Étapes terminées', 'Partages'],
		stats.learners.map((l) => [l.vid, l.countryCode, l.city, l.device, l.browser, l.os, l.lang, l.firstSeen, l.lastSeen, l.activeDays, l.events, l.lessonsViewed, l.stepsDone, l.shares])
	);
};
