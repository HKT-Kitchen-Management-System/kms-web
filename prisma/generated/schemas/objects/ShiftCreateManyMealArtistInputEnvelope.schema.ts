import { z } from 'zod';
import { ShiftCreateManyMealArtistInputObjectSchema } from './ShiftCreateManyMealArtistInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.ShiftCreateManyMealArtistInputEnvelope> = z
  .object({
    data: z.union([
      z.lazy(() => ShiftCreateManyMealArtistInputObjectSchema),
      z.lazy(() => ShiftCreateManyMealArtistInputObjectSchema).array(),
    ]),
    skipDuplicates: z.boolean().optional(),
  })
  .strict();

export const ShiftCreateManyMealArtistInputEnvelopeObjectSchema = Schema;
