import { z } from 'zod';

export const authorSchema = z.object({
  username: z.string(),
  bio: z.string().nullable(),
  image: z.string().nullable(),
  following: z.boolean(),
});

export const articleSchema = z.object({
  article: z.object({
    slug: z.string().min(1),
    title: z.string(),
    description: z.string().max(200),
    body: z.string(),
    tagList: z.array(z.string()),
    createdAt: z.iso.datetime(),
    updatedAt: z.iso.datetime(),
    favorited: z.boolean(),
    favoritesCount: z.number().min(0),
    author: authorSchema,
  }),
});
