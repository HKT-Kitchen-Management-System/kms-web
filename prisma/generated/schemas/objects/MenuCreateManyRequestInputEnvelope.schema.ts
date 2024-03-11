import { z } from 'zod';
import { MenuCreateManyRequestInputObjectSchema } from './MenuCreateManyRequestInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.MenuCreateManyRequestInputEnvelope> = z
  .object({
    data: z.union([
      z.lazy(() => MenuCreateManyRequestInputObjectSchema),
      z.lazy(() => MenuCreateManyRequestInputObjectSchema).array(),
    ]),
    skipDuplicates: z.boolean().optional(),
  })
  .strict();

export const MenuCreateManyRequestInputEnvelopeObjectSchema = Schema;
