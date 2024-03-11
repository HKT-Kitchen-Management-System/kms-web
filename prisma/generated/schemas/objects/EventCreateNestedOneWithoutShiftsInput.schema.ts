import { z } from 'zod';
import { EventCreateWithoutShiftsInputObjectSchema } from './EventCreateWithoutShiftsInput.schema';
import { EventUncheckedCreateWithoutShiftsInputObjectSchema } from './EventUncheckedCreateWithoutShiftsInput.schema';
import { EventCreateOrConnectWithoutShiftsInputObjectSchema } from './EventCreateOrConnectWithoutShiftsInput.schema';
import { EventWhereUniqueInputObjectSchema } from './EventWhereUniqueInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.EventCreateNestedOneWithoutShiftsInput> = z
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
    connect: z.lazy(() => EventWhereUniqueInputObjectSchema).optional(),
  })
  .strict();

export const EventCreateNestedOneWithoutShiftsInputObjectSchema = Schema;
