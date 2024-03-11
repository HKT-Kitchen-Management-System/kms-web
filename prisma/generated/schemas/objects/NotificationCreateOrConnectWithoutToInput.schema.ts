import { z } from 'zod';
import { NotificationWhereUniqueInputObjectSchema } from './NotificationWhereUniqueInput.schema';
import { NotificationCreateWithoutToInputObjectSchema } from './NotificationCreateWithoutToInput.schema';
import { NotificationUncheckedCreateWithoutToInputObjectSchema } from './NotificationUncheckedCreateWithoutToInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.NotificationCreateOrConnectWithoutToInput> = z
  .object({
    where: z.lazy(() => NotificationWhereUniqueInputObjectSchema),
    create: z.union([
      z.lazy(() => NotificationCreateWithoutToInputObjectSchema),
      z.lazy(() => NotificationUncheckedCreateWithoutToInputObjectSchema),
    ]),
  })
  .strict();

export const NotificationCreateOrConnectWithoutToInputObjectSchema = Schema;
