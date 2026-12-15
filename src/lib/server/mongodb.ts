import { MongoClient } from 'mongodb';
import { env } from '$env/dynamic/private';

const globalForMongo = globalThis as typeof globalThis & {
	_mongoClientPromise?: Promise<MongoClient>;
};

function getMongoUri(): string {
	const uri = env.MONGODB_URI?.trim();
	if (!uri) {
		throw new Error('MONGODB_URI is not configured');
	}
	return uri;
}

function getDbNameFromUri(uri: string): string | null {
	const match = uri.match(/mongodb(?:\+srv)?:\/\/[^/]+\/([^/?]+)/);
	return match?.[1] ?? null;
}

function getDbName(): string {
	if (env.MONGODB_DB_NAME?.trim()) {
		return env.MONGODB_DB_NAME.trim();
	}
	return getDbNameFromUri(getMongoUri()) ?? 'qaratech';
}

// Fail fast instead of the 30 s driver default: a visitor should not wait half a minute when the
// primary of the free Atlas cluster is briefly unreachable. One more attempt covers short outages.
const CONNECT_OPTIONS = {
	serverSelectionTimeoutMS: 6000,
	connectTimeoutMS: 6000,
	maxPoolSize: 5
};

async function createClient(): Promise<MongoClient> {
	let lastError: unknown;
	for (let attempt = 0; attempt < 2; attempt++) {
		const client = new MongoClient(getMongoUri(), CONNECT_OPTIONS);
		try {
			return await client.connect();
		} catch (error) {
			lastError = error;
			await client.close().catch(() => {});
		}
	}
	throw lastError;
}

function getClientPromise(): Promise<MongoClient> {
	if (!globalForMongo._mongoClientPromise) {
		globalForMongo._mongoClientPromise = createClient().catch((error) => {
			globalForMongo._mongoClientPromise = undefined;
			throw error;
		});
	}
	return globalForMongo._mongoClientPromise;
}

export async function getDb() {
	const client = await getClientPromise();
	return client.db(getDbName());
}
