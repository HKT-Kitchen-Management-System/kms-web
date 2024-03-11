import { z } from 'zod';
import { RequestWhereInputObjectSchema } from './RequestWhereInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.RequestRelationFilter> = z
  .object({
    is: z
      .lazy(() => RequestWhereInputObjectSchema)
      .optional()
      .nullable(),
    isNot: z
      .lazy(() => RequestWhereInputObjectSchema)
      .optional()
      .nullable(),
  })
  .strict();

export const RequestRelationFilterObjectSchema = Schema;
