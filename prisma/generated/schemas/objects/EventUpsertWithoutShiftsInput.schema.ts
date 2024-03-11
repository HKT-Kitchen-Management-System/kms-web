import { z } from 'zod';
import { EventUpdateWithoutShiftsInputObjectSchema } from './EventUpdateWithoutShiftsInput.schema';
import { EventUncheckedUpdateWithoutShiftsInputObjectSchema } from './EventUncheckedUpdateWithoutShiftsInput.schema';
import { EventCreateWithoutShiftsInputObjectSchema } from './EventCreateWithoutShiftsInput.schema';
import { EventUncheckedCreateWithoutShiftsInputObjectSchema } from './EventUncheckedCreateWithoutShiftsInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.EventUpsertWithoutShiftsInput> = z
  .object({
    update: z.union([
      z.lazy(() => EventUpdateWithoutShiftsInputObjectSchema),
      z.lazy(() => EventUncheckedUpdateWithoutShiftsInputObjectSchema),
    ]),
    create: z.union([
      z.lazy(() => EventCreateWithoutShiftsInputObjectSchema),
      z.lazy(() => EventUncheckedCreateWithoutShiftsInputObjectSchema),
    ]),
  })
  .strict();

export const EventUpsertWithoutShiftsInputObjectSchema = Schema;
