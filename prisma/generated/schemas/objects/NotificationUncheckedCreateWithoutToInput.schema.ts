import { z } from 'zod';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.NotificationUncheckedCreateWithoutToInput> = z
  .object({
    id: z.number().optional(),
    message: z.string(),
    lastModified: z.coerce.date().optional(),
  })
  .strict();

export const NotificationUncheckedCreateWithoutToInputObjectSchema = Schema;
