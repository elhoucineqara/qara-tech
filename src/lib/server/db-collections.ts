import type { Document } from 'mongodb';
import { getDb } from '$lib/server/mongodb';

export const COLLECTIONS = {
	CONTACT_MESSAGES: 'contact_messages',
	VISITS: 'visits',
	BLOG_POSTS: 'blog_posts',
	SCHEDULED_EMAILS: 'scheduled_emails',
	LEARN_EVENTS: 'learn_events'
} as const;

let initPromise: Promise<void> | null = null;

async function createIndexes(): Promise<void> {
	const db = await getDb();

	const contactMessages = db.collection(COLLECTIONS.CONTACT_MESSAGES);
	await contactMessages.createIndex({ id: 1 }, { unique: true });
	await contactMessages.createIndex({ createdAt: -1 });
	await contactMessages.createIndex({ read: 1 });
	await contactMessages.createIndex({ email: 1 });

	const visits = db.collection(COLLECTIONS.VISITS);
	await visits.createIndex({ id: 1 }, { unique: true });
	await visits.createIndex({ createdAt: -1 });
	await visits.createIndex({ countryCode: 1 });
	await visits.createIndex({ path: 1 });
	await visits.createIndex({ visitorId: 1 });
	await visits.createIndex({ device: 1 });
	await visits.createIndex({ site: 1, createdAt: -1 });

	const blogPosts = db.collection(COLLECTIONS.BLOG_POSTS);
	await blogPosts.createIndex({ slug: 1 }, { unique: true });
	await blogPosts.createIndex({ date: -1 });
	await blogPosts.createIndex({ published: 1 });

	const learnEvents = db.collection(COLLECTIONS.LEARN_EVENTS);
	await learnEvents.createIndex({ createdAt: -1 });
	await learnEvents.createIndex({ vid: 1, course: 1 });
	await learnEvents.createIndex({ type: 1, course: 1 });

	const scheduledEmails = db.collection(COLLECTIONS.SCHEDULED_EMAILS);
	await scheduledEmails.createIndex({ status: 1, scheduledAt: 1 });
}

export async function ensureDbCollections(): Promise<void> {
	if (!initPromise) {
		initPromise = createIndexes().catch((error) => {
			initPromise = null;
			throw error;
		});
	}
	return initPromise;
}

export async function getCollection<T extends Document>(name: string) {
	await ensureDbCollections();
	const db = await getDb();
	return db.collection<T>(name);
}
