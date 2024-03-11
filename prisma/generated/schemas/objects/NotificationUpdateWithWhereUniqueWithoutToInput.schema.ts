import { z } from 'zod';
import { NotificationWhereUniqueInputObjectSchema } from './NotificationWhereUniqueInput.schema';
import { NotificationUpdateWithoutToInputObjectSchema } from './NotificationUpdateWithoutToInput.schema';
import { NotificationUncheckedUpdateWithoutToInputObjectSchema } from './NotificationUncheckedUpdateWithoutToInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.NotificationUpdateWithWhereUniqueWithoutToInput> =
  z
    .object({
      where: z.lazy(() => NotificationWhereUniqueInputObjectSchema),
      data: z.union([
        z.lazy(() => NotificationUpdateWithoutToInputObjectSchema),
        z.lazy(() => NotificationUncheckedUpdateWithoutToInputObjectSchema),
      ]),
    })
    .strict();

export const NotificationUpdateWithWhereUniqueWithoutToInputObjectSchema =
  Schema;
