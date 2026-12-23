import type { APIRoute } from 'astro';
import { sitemapResponse } from '../lib/sitemap';

// The translations hidden from Google; submit this one to Bing only (src/config/googleIndex.ts)
export const GET: APIRoute = () => sitemapResponse('languages');
