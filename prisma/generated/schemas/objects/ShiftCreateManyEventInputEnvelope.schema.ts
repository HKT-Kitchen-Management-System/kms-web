import { z } from 'zod';
import { ShiftCreateManyEventInputObjectSchema } from './ShiftCreateManyEventInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.ShiftCreateManyEventInputEnvelope> = z
  .object({
    data: z.union([
      z.lazy(() => ShiftCreateManyEventInputObjectSchema),
      z.lazy(() => ShiftCreateManyEventInputObjectSchema).array(),
    ]),
    skipDuplicates: z.boolean().optional(),
  })
  .strict();

export const ShiftCreateManyEventInputEnvelopeObjectSchema = Schema;
