import { z } from 'zod';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.CustomerUncheckedCreateWithoutOrdersInput> = z
  .object({
    id: z.number().optional(),
    email: z.string(),
    name: z.string(),
    lastModified: z.coerce.date().optional(),
  })
  .strict();

export const CustomerUncheckedCreateWithoutOrdersInputObjectSchema = Schema;
