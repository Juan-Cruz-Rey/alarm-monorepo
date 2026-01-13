import { z } from 'zod';

/**
 * Zod schemas for SEO validation
 */

export const seoSchema = z.object({
  title: z.string().min(10).max(60, 'Title should be max 60 characters for SEO'),
  description: z
    .string()
    .min(50, 'Description should be at least 50 characters')
    .max(160, 'Description should be max 160 characters for SEO'),
  keywords: z
    .array(z.string())
    .min(3, 'At least 3 keywords recommended')
    .max(10, 'Max 10 keywords recommended'),
  ogImage: z.string().url().optional(),
  noindex: z.boolean().default(false),
});

export const toolSchema = z.object({
  // Basic metadata
  title: z.string().min(1),
  slug: z.string().min(1),
  description: z.string().min(1),

  // SEO
  seo: seoSchema,

  // Classification
  vertical: z.enum([
    'alarm',
    'timer',
    'stopwatch',
    'countdown',
    'clock',
    'calculator',
    'worldClock',
    'weekNumber',
  ]),
  category: z.string(),
  tags: z.array(z.string()),

  // i18n
  language: z.string(),
  translationKey: z.string(),

  // Content
  publishDate: z.date(),
  updateDate: z.date().optional(),

  // Features
  featured: z.boolean().default(false),
  relatedTools: z.array(z.string()).optional(),
});

export type ToolSchema = z.infer<typeof toolSchema>;
export type SEOSchema = z.infer<typeof seoSchema>;
