import { z } from 'zod';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.MealWhereUniqueInput> = z
  .object({
    id: z.number().optional(),
  })
  .strict();

export const MealWhereUniqueInputObjectSchema = Schema;
