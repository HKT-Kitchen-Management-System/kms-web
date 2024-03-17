import { z } from 'zod';
import { RequestCreateManyOrderInputObjectSchema } from './RequestCreateManyOrderInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.RequestCreateManyOrderInputEnvelope> = z
  .object({
    data: z.union([
      z.lazy(() => RequestCreateManyOrderInputObjectSchema),
      z.lazy(() => RequestCreateManyOrderInputObjectSchema).array(),
    ]),
    skipDuplicates: z.boolean().optional(),
  })
  .strict();

export const RequestCreateManyOrderInputEnvelopeObjectSchema = Schema;
