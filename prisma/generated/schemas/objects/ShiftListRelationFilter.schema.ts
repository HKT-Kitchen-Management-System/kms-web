import { z } from 'zod';
import { ShiftWhereInputObjectSchema } from './ShiftWhereInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.ShiftListRelationFilter> = z
  .object({
    every: z.lazy(() => ShiftWhereInputObjectSchema).optional(),
    some: z.lazy(() => ShiftWhereInputObjectSchema).optional(),
    none: z.lazy(() => ShiftWhereInputObjectSchema).optional(),
  })
  .strict();

export const ShiftListRelationFilterObjectSchema = Schema;
