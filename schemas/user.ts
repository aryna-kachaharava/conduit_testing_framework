import { z } from 'zod';

export const userSchema = z.object({
  user: z.object({
    username: z.string(),
    email: z.string(),
    token: z.string().min(1),
    bio: z.string().nullable(),
    image: z.string().nullable(),
  }),
});

export const errorSchema = z.object({
  errors: z.record(z.string(), z.array(z.string())),
});
