/**
 * Canonical public URL of the site. Every absolute URL (canonical, Open Graph,
 * sitemap, robots, emails) must be built from this constant so the domain is
 * defined in a single place.
 */
export const SITE_URL = 'https://elhoucineqara.com';

/** The blog lives on its own site (separate repo, same backend). */
export const BLOG_URL = 'https://blog.elhoucineqara.com';

export const LEARN_URL = 'https://learn.elhoucineqara.com';
export const SHOP_URL = 'https://shop.elhoucineqara.com';

export const SITE_NAME = 'El Houcine QARA';

/** Public, indexable pages (used by the sitemap and llms.txt). */
export const STATIC_PAGES: { path: string; priority: number; changefreq: string }[] = [
	{ path: '/', priority: 1.0, changefreq: 'weekly' },
	{ path: '/about', priority: 0.8, changefreq: 'monthly' },
	{ path: '/services', priority: 0.9, changefreq: 'monthly' },
	{ path: '/projects', priority: 0.9, changefreq: 'monthly' },
	{ path: '/contact', priority: 0.8, changefreq: 'yearly' },
	{ path: '/privacy', priority: 0.3, changefreq: 'yearly' }
];
