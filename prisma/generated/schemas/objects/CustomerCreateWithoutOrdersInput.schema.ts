import { z } from 'zod';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.CustomerCreateWithoutOrdersInput> = z
  .object({
    email: z.string(),
    name: z.string(),
    lastModified: z.coerce.date().optional(),
  })
  .strict();

export const CustomerCreateWithoutOrdersInputObjectSchema = Schema;
