import { z } from 'zod';
import { EventWhereUniqueInputObjectSchema } from './EventWhereUniqueInput.schema';
import { EventCreateWithoutShiftsInputObjectSchema } from './EventCreateWithoutShiftsInput.schema';
import { EventUncheckedCreateWithoutShiftsInputObjectSchema } from './EventUncheckedCreateWithoutShiftsInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.EventCreateOrConnectWithoutShiftsInput> = z
  .object({
    where: z.lazy(() => EventWhereUniqueInputObjectSchema),
    create: z.union([
      z.lazy(() => EventCreateWithoutShiftsInputObjectSchema),
      z.lazy(() => EventUncheckedCreateWithoutShiftsInputObjectSchema),
    ]),
  })
  .strict();

export const EventCreateOrConnectWithoutShiftsInputObjectSchema = Schema;
