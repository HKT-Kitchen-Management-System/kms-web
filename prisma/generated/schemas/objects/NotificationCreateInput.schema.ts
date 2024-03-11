import { z } from 'zod';
import { UserCreateNestedOneWithoutNotificationsInputObjectSchema } from './UserCreateNestedOneWithoutNotificationsInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.NotificationCreateInput> = z
  .object({
    message: z.string(),
    lastModified: z.coerce.date().optional(),
    to: z.lazy(() => UserCreateNestedOneWithoutNotificationsInputObjectSchema),
  })
  .strict();

export const NotificationCreateInputObjectSchema = Schema;
