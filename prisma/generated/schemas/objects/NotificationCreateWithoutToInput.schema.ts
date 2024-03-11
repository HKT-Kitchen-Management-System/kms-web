import { z } from 'zod';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.NotificationCreateWithoutToInput> = z
  .object({
    message: z.string(),
    lastModified: z.coerce.date().optional(),
  })
  .strict();

export const NotificationCreateWithoutToInputObjectSchema = Schema;
