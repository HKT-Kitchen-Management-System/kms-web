import { z } from 'zod';
import { EventCreateWithoutOrderInputObjectSchema } from './EventCreateWithoutOrderInput.schema';
import { EventUncheckedCreateWithoutOrderInputObjectSchema } from './EventUncheckedCreateWithoutOrderInput.schema';
import { EventCreateOrConnectWithoutOrderInputObjectSchema } from './EventCreateOrConnectWithoutOrderInput.schema';
import { EventUpsertWithWhereUniqueWithoutOrderInputObjectSchema } from './EventUpsertWithWhereUniqueWithoutOrderInput.schema';
import { EventCreateManyOrderInputEnvelopeObjectSchema } from './EventCreateManyOrderInputEnvelope.schema';
import { EventWhereUniqueInputObjectSchema } from './EventWhereUniqueInput.schema';
import { EventUpdateWithWhereUniqueWithoutOrderInputObjectSchema } from './EventUpdateWithWhereUniqueWithoutOrderInput.schema';
import { EventUpdateManyWithWhereWithoutOrderInputObjectSchema } from './EventUpdateManyWithWhereWithoutOrderInput.schema';
import { EventScalarWhereInputObjectSchema } from './EventScalarWhereInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.EventUncheckedUpdateManyWithoutOrderNestedInput> =
  z
    .object({
      create: z
        .union([
          z.lazy(() => EventCreateWithoutOrderInputObjectSchema),
          z.lazy(() => EventCreateWithoutOrderInputObjectSchema).array(),
          z.lazy(() => EventUncheckedCreateWithoutOrderInputObjectSchema),
          z
            .lazy(() => EventUncheckedCreateWithoutOrderInputObjectSchema)
            .array(),
        ])
        .optional(),
      connectOrCreate: z
        .union([
          z.lazy(() => EventCreateOrConnectWithoutOrderInputObjectSchema),
          z
            .lazy(() => EventCreateOrConnectWithoutOrderInputObjectSchema)
            .array(),
        ])
        .optional(),
      upsert: z
        .union([
          z.lazy(() => EventUpsertWithWhereUniqueWithoutOrderInputObjectSchema),
          z
            .lazy(() => EventUpsertWithWhereUniqueWithoutOrderInputObjectSchema)
            .array(),
        ])
        .optional(),
      createMany: z
        .lazy(() => EventCreateManyOrderInputEnvelopeObjectSchema)
        .optional(),
      set: z
        .union([
          z.lazy(() => EventWhereUniqueInputObjectSchema),
          z.lazy(() => EventWhereUniqueInputObjectSchema).array(),
        ])
        .optional(),
      disconnect: z
        .union([
          z.lazy(() => EventWhereUniqueInputObjectSchema),
          z.lazy(() => EventWhereUniqueInputObjectSchema).array(),
        ])
        .optional(),
      delete: z
        .union([
          z.lazy(() => EventWhereUniqueInputObjectSchema),
          z.lazy(() => EventWhereUniqueInputObjectSchema).array(),
        ])
        .optional(),
      connect: z
        .union([
          z.lazy(() => EventWhereUniqueInputObjectSchema),
          z.lazy(() => EventWhereUniqueInputObjectSchema).array(),
        ])
        .optional(),
      update: z
        .union([
          z.lazy(() => EventUpdateWithWhereUniqueWithoutOrderInputObjectSchema),
          z
            .lazy(() => EventUpdateWithWhereUniqueWithoutOrderInputObjectSchema)
            .array(),
        ])
        .optional(),
      updateMany: z
        .union([
          z.lazy(() => EventUpdateManyWithWhereWithoutOrderInputObjectSchema),
          z
            .lazy(() => EventUpdateManyWithWhereWithoutOrderInputObjectSchema)
            .array(),
        ])
        .optional(),
      deleteMany: z
        .union([
          z.lazy(() => EventScalarWhereInputObjectSchema),
          z.lazy(() => EventScalarWhereInputObjectSchema).array(),
        ])
        .optional(),
    })
    .strict();

export const EventUncheckedUpdateManyWithoutOrderNestedInputObjectSchema =
  Schema;
