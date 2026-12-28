import { z } from 'zod';
import { authorSchema } from './article';

export const commentSchema = z.object({
  comment: z.object({
    id: z.number().int(),
    body: z.string().max(200),
    createdAt: z.iso.datetime(),
    updatedAt: z.iso.datetime(),
    author: authorSchema,
  }),
});
