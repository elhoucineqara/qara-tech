/**
 * Unpublishes the generic demo articles that were seeded when the blog was created.
 *
 *   node scripts/unpublish-demo-articles.js           (dry run: lists what would change)
 *   node scripts/unpublish-demo-articles.js --apply   (sets published: false)
 *
 * Nothing is deleted: an article can be published again from the admin or by setting published back to true.
 * Reads MONGODB_URI from .env, like the other scripts.
 */
import { MongoClient } from 'mongodb';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const SLUGS = [
	'ai-in-modern-education',
	'future-of-learning-ai',
	'ai-and-education',
	'getting-started-with-sveltekit',
	'mastering-typescript',
	'building-responsive-designs-with-tailwindcss'
];

const apply = process.argv.includes('--apply');
const here = dirname(fileURLToPath(import.meta.url));
const env = {};
fs.readFileSync(join(here, '..', '.env'), 'utf-8').split('\n').forEach((l) => {
	const m = l.match(/^\s*([\w.-]+)\s*=\s*(.*)?\s*$/);
	if (m) env[m[1]] = (m[2] || '').replace(/^["']|["']$/g, '');
});
if (!env.MONGODB_URI) {
	console.error('MONGODB_URI is not set in .env');
	process.exit(1);
}

const client = new MongoClient(env.MONGODB_URI);
try {
	const col = client.db('qaratech').collection('blog_posts');
	const found = await col.find({ slug: { $in: SLUGS } }, { projection: { slug: 1, published: 1 } }).toArray();
	for (const d of found) console.log(`${apply ? 'UNPUBLISH' : 'WOULD UNPUBLISH'} ${d.slug} (currently published: ${d.published})`);
	const missing = SLUGS.filter((s) => !found.some((d) => d.slug === s));
	if (missing.length) console.log('Not found in the database:', missing.join(', '));
	if (apply) {
		const r = await col.updateMany({ slug: { $in: SLUGS } }, { $set: { published: false } });
		console.log(`${r.modifiedCount} article(s) unpublished.`);
	} else {
		console.log('Dry run only. Re-run with --apply to write the changes.');
	}
} finally {
	await client.close();
}
