import { z } from 'zod';
import { NotificationCreateWithoutToInputObjectSchema } from './NotificationCreateWithoutToInput.schema';
import { NotificationUncheckedCreateWithoutToInputObjectSchema } from './NotificationUncheckedCreateWithoutToInput.schema';
import { NotificationCreateOrConnectWithoutToInputObjectSchema } from './NotificationCreateOrConnectWithoutToInput.schema';
import { NotificationCreateManyToInputEnvelopeObjectSchema } from './NotificationCreateManyToInputEnvelope.schema';
import { NotificationWhereUniqueInputObjectSchema } from './NotificationWhereUniqueInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.NotificationUncheckedCreateNestedManyWithoutToInput> =
  z
    .object({
      create: z
        .union([
          z.lazy(() => NotificationCreateWithoutToInputObjectSchema),
          z.lazy(() => NotificationCreateWithoutToInputObjectSchema).array(),
          z.lazy(() => NotificationUncheckedCreateWithoutToInputObjectSchema),
          z
            .lazy(() => NotificationUncheckedCreateWithoutToInputObjectSchema)
            .array(),
        ])
        .optional(),
      connectOrCreate: z
        .union([
          z.lazy(() => NotificationCreateOrConnectWithoutToInputObjectSchema),
          z
            .lazy(() => NotificationCreateOrConnectWithoutToInputObjectSchema)
            .array(),
        ])
        .optional(),
      createMany: z
        .lazy(() => NotificationCreateManyToInputEnvelopeObjectSchema)
        .optional(),
      connect: z
        .union([
          z.lazy(() => NotificationWhereUniqueInputObjectSchema),
          z.lazy(() => NotificationWhereUniqueInputObjectSchema).array(),
        ])
        .optional(),
    })
    .strict();

export const NotificationUncheckedCreateNestedManyWithoutToInputObjectSchema =
  Schema;
