import { z } from 'zod';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.MenuCreateManyInput> = z
  .object({
    id: z.number().optional(),
    description: z.string(),
    name: z.string(),
    lowPrice: z.number(),
    highPrice: z.number(),
    price: z.number(),
    requestId: z.number().optional().nullable(),
    lastModified: z.coerce.date().optional(),
  })
  .strict();

export const MenuCreateManyInputObjectSchema = Schema;
