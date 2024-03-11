import { z } from 'zod';
import { NotificationWhereUniqueInputObjectSchema } from './NotificationWhereUniqueInput.schema';
import { NotificationUpdateWithoutToInputObjectSchema } from './NotificationUpdateWithoutToInput.schema';
import { NotificationUncheckedUpdateWithoutToInputObjectSchema } from './NotificationUncheckedUpdateWithoutToInput.schema';
import { NotificationCreateWithoutToInputObjectSchema } from './NotificationCreateWithoutToInput.schema';
import { NotificationUncheckedCreateWithoutToInputObjectSchema } from './NotificationUncheckedCreateWithoutToInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.NotificationUpsertWithWhereUniqueWithoutToInput> =
  z
    .object({
      where: z.lazy(() => NotificationWhereUniqueInputObjectSchema),
      update: z.union([
        z.lazy(() => NotificationUpdateWithoutToInputObjectSchema),
        z.lazy(() => NotificationUncheckedUpdateWithoutToInputObjectSchema),
      ]),
      create: z.union([
        z.lazy(() => NotificationCreateWithoutToInputObjectSchema),
        z.lazy(() => NotificationUncheckedCreateWithoutToInputObjectSchema),
      ]),
    })
    .strict();

export const NotificationUpsertWithWhereUniqueWithoutToInputObjectSchema =
  Schema;
