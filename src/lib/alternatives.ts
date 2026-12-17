import { getCollection, type CollectionEntry } from 'astro:content';

/** Every comparison page, in alphabetical order of the other tool */
export async function allAlternatives(): Promise<CollectionEntry<'alternatives'>[]> {
  const pages = await getCollection('alternatives');
  return pages.sort((a, b) => a.data.competitor.localeCompare(b.data.competitor, 'en'));
}
