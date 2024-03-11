import { z } from 'zod';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.MealCreateManyInput> = z
  .object({
    id: z.number().optional(),
    description: z.string(),
    name: z.string(),
    quantity: z.number(),
    lastModified: z.coerce.date().optional(),
    picture: z.string(),
  })
  .strict();

export const MealCreateManyInputObjectSchema = Schema;
