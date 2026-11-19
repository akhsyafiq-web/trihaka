/**
 * CMS dasar Fase 1: konten yang sering berubah disimpan sebagai JSON di src/content
 * dan divalidasi dengan skema di bawah. Strukturnya siap dipindah ke headless CMS.
 */
import { defineCollection } from 'astro:content';
import { file } from 'astro/loaders';
import { z } from 'astro/zod';

const dot = z.enum(['willa', 'navapos', 'iptv', 'hris']);

const products = defineCollection({
  loader: file('src/content/products.json'),
  schema: z.object({
    order: z.number(),
    name: z.string(),
    icon: z.string(),
    dot,
    href: z.string(),
    desc: z.string(),
    features: z.array(z.string()),
    segment: z.string(),
    headline: z.string(),
    shot: z.string(),
    modules: z.array(z.object({ icon: z.string(), title: z.string(), desc: z.string() })),
  }),
});

const faq = defineCollection({
  loader: file('src/content/faq.json'),
  schema: z.object({
    order: z.number(),
    page: z.array(z.string()),
    q: z.string(),
    a: z.string(),
  }),
});

const clients = defineCollection({
  loader: file('src/content/clients.json'),
  schema: z.object({
    order: z.number(),
    name: z.string(),
    src: z.string().optional(),
    approved: z.boolean(),
  }),
});

const stats = defineCollection({
  loader: file('src/content/stats.json'),
  schema: z.object({
    order: z.number(),
    value: z.string(),
    label: z.string(),
    confirmed: z.boolean(),
  }),
});

const cases = defineCollection({
  loader: file('src/content/cases.json'),
  schema: z.object({
    industry: z.string(),
    client: z.string(),
    metric: z.string(),
    title: z.string(),
    summary: z.string(),
    quote: z.string().optional(),
    quoteBy: z.string().optional(),
    products: z.array(dot),
    featured: z.boolean(),
  }),
});

export const collections = { products, faq, clients, stats, cases };
