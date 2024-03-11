import { z } from 'zod';
import { NotificationCreateWithoutToInputObjectSchema } from './NotificationCreateWithoutToInput.schema';
import { NotificationUncheckedCreateWithoutToInputObjectSchema } from './NotificationUncheckedCreateWithoutToInput.schema';
import { NotificationCreateOrConnectWithoutToInputObjectSchema } from './NotificationCreateOrConnectWithoutToInput.schema';
import { NotificationUpsertWithWhereUniqueWithoutToInputObjectSchema } from './NotificationUpsertWithWhereUniqueWithoutToInput.schema';
import { NotificationCreateManyToInputEnvelopeObjectSchema } from './NotificationCreateManyToInputEnvelope.schema';
import { NotificationWhereUniqueInputObjectSchema } from './NotificationWhereUniqueInput.schema';
import { NotificationUpdateWithWhereUniqueWithoutToInputObjectSchema } from './NotificationUpdateWithWhereUniqueWithoutToInput.schema';
import { NotificationUpdateManyWithWhereWithoutToInputObjectSchema } from './NotificationUpdateManyWithWhereWithoutToInput.schema';
import { NotificationScalarWhereInputObjectSchema } from './NotificationScalarWhereInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.NotificationUncheckedUpdateManyWithoutToNestedInput> =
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
      upsert: z
        .union([
          z.lazy(
            () => NotificationUpsertWithWhereUniqueWithoutToInputObjectSchema,
          ),
          z
            .lazy(
              () => NotificationUpsertWithWhereUniqueWithoutToInputObjectSchema,
            )
            .array(),
        ])
        .optional(),
      createMany: z
        .lazy(() => NotificationCreateManyToInputEnvelopeObjectSchema)
        .optional(),
      set: z
        .union([
          z.lazy(() => NotificationWhereUniqueInputObjectSchema),
          z.lazy(() => NotificationWhereUniqueInputObjectSchema).array(),
        ])
        .optional(),
      disconnect: z
        .union([
          z.lazy(() => NotificationWhereUniqueInputObjectSchema),
          z.lazy(() => NotificationWhereUniqueInputObjectSchema).array(),
        ])
        .optional(),
      delete: z
        .union([
          z.lazy(() => NotificationWhereUniqueInputObjectSchema),
          z.lazy(() => NotificationWhereUniqueInputObjectSchema).array(),
        ])
        .optional(),
      connect: z
        .union([
          z.lazy(() => NotificationWhereUniqueInputObjectSchema),
          z.lazy(() => NotificationWhereUniqueInputObjectSchema).array(),
        ])
        .optional(),
      update: z
        .union([
          z.lazy(
            () => NotificationUpdateWithWhereUniqueWithoutToInputObjectSchema,
          ),
          z
            .lazy(
              () => NotificationUpdateWithWhereUniqueWithoutToInputObjectSchema,
            )
            .array(),
        ])
        .optional(),
      updateMany: z
        .union([
          z.lazy(
            () => NotificationUpdateManyWithWhereWithoutToInputObjectSchema,
          ),
          z
            .lazy(
              () => NotificationUpdateManyWithWhereWithoutToInputObjectSchema,
            )
            .array(),
        ])
        .optional(),
      deleteMany: z
        .union([
          z.lazy(() => NotificationScalarWhereInputObjectSchema),
          z.lazy(() => NotificationScalarWhereInputObjectSchema).array(),
        ])
        .optional(),
    })
    .strict();

export const NotificationUncheckedUpdateManyWithoutToNestedInputObjectSchema =
  Schema;
