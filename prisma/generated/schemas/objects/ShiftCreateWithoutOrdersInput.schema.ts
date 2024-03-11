import { z } from 'zod';
import { EventCreateNestedOneWithoutShiftsInputObjectSchema } from './EventCreateNestedOneWithoutShiftsInput.schema';
import { UserCreateNestedOneWithoutShiftsInputObjectSchema } from './UserCreateNestedOneWithoutShiftsInput.schema';
import { RequestCreateNestedOneWithoutShiftsInputObjectSchema } from './RequestCreateNestedOneWithoutShiftsInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.ShiftCreateWithoutOrdersInput> = z
  .object({
    maxResponseTime: z.number(),
    lastModified: z.coerce.date().optional(),
    event: z.lazy(() => EventCreateNestedOneWithoutShiftsInputObjectSchema),
    mealArtist: z.lazy(() => UserCreateNestedOneWithoutShiftsInputObjectSchema),
    request: z.lazy(() => RequestCreateNestedOneWithoutShiftsInputObjectSchema),
  })
  .strict();

export const ShiftCreateWithoutOrdersInputObjectSchema = Schema;
