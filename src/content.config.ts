import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/* Articoli del blog: un file .md per articolo, nella cartella della lingua.
   Il nome del file diventa l'indirizzo:
     src/content/blog/it/hatha-vinyasa-yin.md -> /blog/hatha-vinyasa-yin/
     src/content/blog/en/hatha-vinyasa-yin.md -> /en/blog/hatha-vinyasa-yin/
   Usa lo stesso nome di file per la traduzione: la bandiera passa dall'uno all'altro. */
const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    cover: z.string(),
    coverAlt: z.string(),
    /* quale parte della foto tenere quando viene ritagliata (es. "50% 80%") */
    coverPosition: z.string().default('50% 50%'),
  }),
});

export const collections = { blog };
