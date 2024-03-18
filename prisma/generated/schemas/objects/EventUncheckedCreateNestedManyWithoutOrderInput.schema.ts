import { z } from 'zod';
import { EventCreateWithoutOrderInputObjectSchema } from './EventCreateWithoutOrderInput.schema';
import { EventUncheckedCreateWithoutOrderInputObjectSchema } from './EventUncheckedCreateWithoutOrderInput.schema';
import { EventCreateOrConnectWithoutOrderInputObjectSchema } from './EventCreateOrConnectWithoutOrderInput.schema';
import { EventCreateManyOrderInputEnvelopeObjectSchema } from './EventCreateManyOrderInputEnvelope.schema';
import { EventWhereUniqueInputObjectSchema } from './EventWhereUniqueInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.EventUncheckedCreateNestedManyWithoutOrderInput> =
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
      createMany: z
        .lazy(() => EventCreateManyOrderInputEnvelopeObjectSchema)
        .optional(),
      connect: z
        .union([
          z.lazy(() => EventWhereUniqueInputObjectSchema),
          z.lazy(() => EventWhereUniqueInputObjectSchema).array(),
        ])
        .optional(),
    })
    .strict();

export const EventUncheckedCreateNestedManyWithoutOrderInputObjectSchema =
  Schema;
