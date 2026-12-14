/**
 * Removes mentions of Morocco from the articles already stored in the database.
 *
 *   node scripts/remove-morocco-from-articles.js           (dry run: shows what would change)
 *   node scripts/remove-morocco-from-articles.js --apply   (writes the changes)
 *
 * Reads MONGODB_URI from .env, like the other scripts. Text that still mentions Morocco after
 * the replacements is listed at the end so that it can be reviewed by hand.
 */
import { MongoClient } from 'mongodb';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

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

// Specific sentences first, then generic fallbacks.
const rules = [
	[/\(au Maroc la loi 09-08, en Europe le RGPD\)/g, '(selon les pays : RGPD en Europe, lois nationales ailleurs)'],
	[/Selon votre pays, la loi 09-08 au Maroc ou le RGPD en Europe s'applique\./g, "Selon votre pays, le RGPD en Europe ou la loi nationale applicable s'applique."],
	[/Au Maroc, la \*\*loi 09-08\*\* encadre cette protection ;/g, 'Selon les pays, des lois nationales encadrent cette protection ;'],
	[/la CNDP au Maroc/g, 'de votre pays'],
	[/pour un site au Maroc ou visant l'Europe/g, "pour un site visant l'Europe ou l'international"],
	[/les bases de la loi 09-08 et du RGPD/g, 'les bases de la protection et du RGPD'],
	[/\bau Maroc\b/g, ''],
	[/\bdu Maroc\b/g, ''],
	[/\ben Maroc\b/g, ''],
	[/\bin Morocco\b/g, ''],
	[/\bMaroc\b/g, ''],
	[/\bMorocco\b/g, ''],
	[/\bmarocain(e|s|es)?\b/gi, ''],
	[/\bMoroccan\b/g, ''],
	[/\+212[\d ]*/g, ''],
	[/ {2,}/g, ' '],
	[/ ([,.;:])/g, '$1']
];
const hit = /maroc|morocc|marocain|\b09-08\b|\+212|\.ma\b/i;

function clean(v) {
	if (typeof v === 'string') return rules.reduce((s, [re, to]) => s.replace(re, to), v);
	if (Array.isArray(v)) return v.map(clean);
	if (v && typeof v === 'object' && !(v instanceof Date) && v.constructor === Object) {
		return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, clean(x)]));
	}
	return v;
}
function leftovers(v, path, out) {
	if (typeof v === 'string' && hit.test(v)) out.push(`${path}: ${v.match(new RegExp(`.{0,50}(${hit.source}).{0,50}`, 'i'))?.[0]}`);
	else if (Array.isArray(v)) v.forEach((x, i) => leftovers(x, `${path}[${i}]`, out));
	else if (v && typeof v === 'object' && v.constructor === Object) Object.entries(v).forEach(([k, x]) => leftovers(x, `${path}.${k}`, out));
}

const client = new MongoClient(env.MONGODB_URI);
try {
	const db = client.db('qaratech');
	for (const name of ['blog_posts']) {
		const col = db.collection(name);
		let changed = 0;
		for (const doc of await col.find({}).toArray()) {
			const { _id, slug, ...rest } = doc;
			const next = clean(rest);
			if (JSON.stringify(next) === JSON.stringify(rest)) continue;
			changed++;
			console.log(`${apply ? 'UPDATE' : 'WOULD UPDATE'} ${name}/${slug}`);
			if (apply) await col.updateOne({ _id }, { $set: next });
			const left = [];
			leftovers(next, 'doc', left);
			left.forEach((l) => console.log('   still to review:', l));
		}
		console.log(`${name}: ${changed} document(s) ${apply ? 'updated' : 'to update'}.`);
	}
	if (!apply) console.log('Dry run only. Re-run with --apply to write the changes.');
} finally {
	await client.close();
}
