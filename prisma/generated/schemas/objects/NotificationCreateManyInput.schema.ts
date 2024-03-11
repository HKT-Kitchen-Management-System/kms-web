import { z } from 'zod';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.NotificationCreateManyInput> = z
  .object({
    id: z.number().optional(),
    message: z.string(),
    toId: z.number(),
    lastModified: z.coerce.date().optional(),
  })
  .strict();

export const NotificationCreateManyInputObjectSchema = Schema;
