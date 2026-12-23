import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from './ui';

/** "it/hatha-vinyasa-yin" -> "hatha-vinyasa-yin" */
export const slugOf = (post: CollectionEntry<'blog'>) => post.id.split('/').slice(1).join('/');

/** Gli articoli di una lingua, dal più recente */
export const postsFor = async (lang: Lang) =>
  (await getCollection('blog', p => p.id.startsWith(`${lang}/`)))
    .sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());

export const readingMinutes = (body = '') => Math.max(1, Math.round(body.split(/\s+/).length / 200));
