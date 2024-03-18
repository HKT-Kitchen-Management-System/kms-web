import { z } from 'zod';
import { RequestWhereInputObjectSchema } from './RequestWhereInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.RequestListRelationFilter> = z
  .object({
    every: z.lazy(() => RequestWhereInputObjectSchema).optional(),
    some: z.lazy(() => RequestWhereInputObjectSchema).optional(),
    none: z.lazy(() => RequestWhereInputObjectSchema).optional(),
  })
  .strict();

export const RequestListRelationFilterObjectSchema = Schema;
