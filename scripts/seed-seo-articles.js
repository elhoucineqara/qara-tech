// Publishes (or updates) the long-form SEO articles in MongoDB.
// Usage:  node scripts/seed-seo-articles.js
// Reads MONGODB_URI from the environment or from the .env file at the project root.
// Existing articles with the same slug are updated; no other article is touched.
import { MongoClient } from 'mongodb';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { articles } from './articles/index.js';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');

function readEnvFile() {
	const path = join(root, '.env');
	if (!fs.existsSync(path)) return {};
	const vars = {};
	for (const line of fs.readFileSync(path, 'utf-8').split('\n')) {
		const m = line.match(/^\s*([\w.-]+)\s*=\s*(.*?)\s*$/);
		if (m) vars[m[1]] = m[2].replace(/^["']|["']$/g, '');
	}
	return vars;
}

const uri = process.env.MONGODB_URI || readEnvFile().MONGODB_URI;
if (!uri) {
	console.error('MONGODB_URI is missing (set it in the environment or in .env).');
	process.exit(1);
}

// Same database name rule as src/lib/server/mongodb.ts.
const env = { ...readEnvFile(), ...process.env };
const dbName =
	env.MONGODB_DB_NAME?.trim() || uri.match(/mongodb(?:\+srv)?:\/\/[^/]+\/([^/?]+)/)?.[1] || 'qaratech';

const client = new MongoClient(uri);
try {
	await client.connect();
	const posts = client.db(dbName).collection('blog_posts');
	for (const article of articles) {
		await posts.updateOne(
			{ slug: article.slug },
			{
				$set: {
					...article,
					author: 'El Houcine QARA',
					image: article.image ?? '',
					updatedAt: new Date()
				},
				// Only a new article starts published: an article unpublished from the admin stays unpublished.
				$setOnInsert: { published: true }
			},
			{ upsert: true }
		);
		console.log(`✔ ${article.slug}`);
	}
	console.log(`${articles.length} article(s) published in "${dbName}".`);
} finally {
	await client.close();
}
