import { z } from 'zod';
import { ShiftCreateManyOrderInputObjectSchema } from './ShiftCreateManyOrderInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.ShiftCreateManyOrderInputEnvelope> = z
  .object({
    data: z.union([
      z.lazy(() => ShiftCreateManyOrderInputObjectSchema),
      z.lazy(() => ShiftCreateManyOrderInputObjectSchema).array(),
    ]),
    skipDuplicates: z.boolean().optional(),
  })
  .strict();

export const ShiftCreateManyOrderInputEnvelopeObjectSchema = Schema;
