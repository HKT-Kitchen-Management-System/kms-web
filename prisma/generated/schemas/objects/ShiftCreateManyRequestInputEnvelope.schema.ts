import { z } from 'zod';
import { ShiftCreateManyRequestInputObjectSchema } from './ShiftCreateManyRequestInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.ShiftCreateManyRequestInputEnvelope> = z
  .object({
    data: z.union([
      z.lazy(() => ShiftCreateManyRequestInputObjectSchema),
      z.lazy(() => ShiftCreateManyRequestInputObjectSchema).array(),
    ]),
    skipDuplicates: z.boolean().optional(),
  })
  .strict();

export const ShiftCreateManyRequestInputEnvelopeObjectSchema = Schema;
