import { services } from './site';


export const localServices = services;

/** Every local URL, used by the sitemap and internal links. */
export function localPaths(): string[] {
	const out: string[] = ['/fr/about'];
	for (const s of services) {
		out.push(`/services/${s.slug}`, `/fr/services/${s.slug}`);
	}
	return out;
}

export const findService = (slug: string) => services.find((s) => s.slug === slug);
