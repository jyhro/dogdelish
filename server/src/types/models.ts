import { z } from 'zod';

const UserZodSchema = z.object({
  id: z.uuid(),
  username: z.string().nullable(),
  email: z.email(),
  password: z.string().min(8),
  phone: z.string().min(10).max(15),
  is_premium: z.boolean().default(false),
  created_at: z.date().default(() => new Date()),
});

export type UserSchema = z.infer<typeof UserZodSchema>;

const ProductsZodSchema = z.object({
  id: z.number().int(),
  name: z.string(),
  description: z.string().optional(),
})
