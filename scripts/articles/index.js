// Single entry point: every long-form article published by the seed script
// and by the admin button. Add new batches here.
import { articles as base } from './seo-articles.js';
import { articles as batch1 } from './batch-1.js';
import { articles as batch2 } from './batch-2.js';
import { articles as batch3 } from './batch-3.js';
import { articles as batch4 } from './batch-4.js';

export const articles = [...base, ...batch1, ...batch2, ...batch3, ...batch4];
