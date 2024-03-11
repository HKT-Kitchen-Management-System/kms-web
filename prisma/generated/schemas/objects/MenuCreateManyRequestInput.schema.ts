import { z } from 'zod';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.MenuCreateManyRequestInput> = z
  .object({
    id: z.number().optional(),
    description: z.string(),
    name: z.string(),
    lowPrice: z.number(),
    highPrice: z.number(),
    price: z.number(),
    lastModified: z.coerce.date().optional(),
  })
  .strict();

export const MenuCreateManyRequestInputObjectSchema = Schema;
