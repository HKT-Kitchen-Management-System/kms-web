import { z } from 'zod';
import { EventCreateWithoutOrdersInputObjectSchema } from './EventCreateWithoutOrdersInput.schema';
import { EventUncheckedCreateWithoutOrdersInputObjectSchema } from './EventUncheckedCreateWithoutOrdersInput.schema';
import { EventCreateOrConnectWithoutOrdersInputObjectSchema } from './EventCreateOrConnectWithoutOrdersInput.schema';
import { EventUpsertWithoutOrdersInputObjectSchema } from './EventUpsertWithoutOrdersInput.schema';
import { EventWhereUniqueInputObjectSchema } from './EventWhereUniqueInput.schema';
import { EventUpdateWithoutOrdersInputObjectSchema } from './EventUpdateWithoutOrdersInput.schema';
import { EventUncheckedUpdateWithoutOrdersInputObjectSchema } from './EventUncheckedUpdateWithoutOrdersInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.EventUpdateOneRequiredWithoutOrdersNestedInput> =
  z
    .object({
      create: z
        .union([
          z.lazy(() => EventCreateWithoutOrdersInputObjectSchema),
          z.lazy(() => EventUncheckedCreateWithoutOrdersInputObjectSchema),
        ])
        .optional(),
      connectOrCreate: z
        .lazy(() => EventCreateOrConnectWithoutOrdersInputObjectSchema)
        .optional(),
      upsert: z
        .lazy(() => EventUpsertWithoutOrdersInputObjectSchema)
        .optional(),
      connect: z.lazy(() => EventWhereUniqueInputObjectSchema).optional(),
      update: z
        .union([
          z.lazy(() => EventUpdateWithoutOrdersInputObjectSchema),
          z.lazy(() => EventUncheckedUpdateWithoutOrdersInputObjectSchema),
        ])
        .optional(),
    })
    .strict();

export const EventUpdateOneRequiredWithoutOrdersNestedInputObjectSchema =
  Schema;
