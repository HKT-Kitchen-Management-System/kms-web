import { z } from 'zod';
import { EventCreateNestedOneWithoutShiftsInputObjectSchema } from './EventCreateNestedOneWithoutShiftsInput.schema';
import { UserCreateNestedOneWithoutShiftsInputObjectSchema } from './UserCreateNestedOneWithoutShiftsInput.schema';
import { OrderCreateNestedManyWithoutShiftsInputObjectSchema } from './OrderCreateNestedManyWithoutShiftsInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.ShiftCreateWithoutRequestInput> = z
  .object({
    maxResponseTime: z.number(),
    lastModified: z.coerce.date().optional(),
    event: z.lazy(() => EventCreateNestedOneWithoutShiftsInputObjectSchema),
    mealArtist: z.lazy(() => UserCreateNestedOneWithoutShiftsInputObjectSchema),
    orders: z
      .lazy(() => OrderCreateNestedManyWithoutShiftsInputObjectSchema)
      .optional(),
  })
  .strict();

export const ShiftCreateWithoutRequestInputObjectSchema = Schema;
