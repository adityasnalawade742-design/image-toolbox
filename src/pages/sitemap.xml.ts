import type { APIRoute } from 'astro';
import { sitemapResponse } from '../lib/sitemap';

// The pages Google may index (src/config/googleIndex.ts)
export const GET: APIRoute = () => sitemapResponse('main');
