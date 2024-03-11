import { z } from 'zod';
import { EventCreateWithoutShiftsInputObjectSchema } from './EventCreateWithoutShiftsInput.schema';
import { EventUncheckedCreateWithoutShiftsInputObjectSchema } from './EventUncheckedCreateWithoutShiftsInput.schema';
import { EventCreateOrConnectWithoutShiftsInputObjectSchema } from './EventCreateOrConnectWithoutShiftsInput.schema';
import { EventUpsertWithoutShiftsInputObjectSchema } from './EventUpsertWithoutShiftsInput.schema';
import { EventWhereUniqueInputObjectSchema } from './EventWhereUniqueInput.schema';
import { EventUpdateWithoutShiftsInputObjectSchema } from './EventUpdateWithoutShiftsInput.schema';
import { EventUncheckedUpdateWithoutShiftsInputObjectSchema } from './EventUncheckedUpdateWithoutShiftsInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.EventUpdateOneRequiredWithoutShiftsNestedInput> =
  z
    .object({
      create: z
        .union([
          z.lazy(() => EventCreateWithoutShiftsInputObjectSchema),
          z.lazy(() => EventUncheckedCreateWithoutShiftsInputObjectSchema),
        ])
        .optional(),
      connectOrCreate: z
        .lazy(() => EventCreateOrConnectWithoutShiftsInputObjectSchema)
        .optional(),
      upsert: z
        .lazy(() => EventUpsertWithoutShiftsInputObjectSchema)
        .optional(),
      connect: z.lazy(() => EventWhereUniqueInputObjectSchema).optional(),
      update: z
        .union([
          z.lazy(() => EventUpdateWithoutShiftsInputObjectSchema),
          z.lazy(() => EventUncheckedUpdateWithoutShiftsInputObjectSchema),
        ])
        .optional(),
    })
    .strict();

export const EventUpdateOneRequiredWithoutShiftsNestedInputObjectSchema =
  Schema;
