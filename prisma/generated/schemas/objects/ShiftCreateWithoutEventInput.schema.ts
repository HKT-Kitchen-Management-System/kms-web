import { z } from 'zod';
import { UserCreateNestedOneWithoutShiftsInputObjectSchema } from './UserCreateNestedOneWithoutShiftsInput.schema';
import { OrderCreateNestedOneWithoutShiftsInputObjectSchema } from './OrderCreateNestedOneWithoutShiftsInput.schema';
import { RequestCreateNestedOneWithoutShiftsInputObjectSchema } from './RequestCreateNestedOneWithoutShiftsInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.ShiftCreateWithoutEventInput> = z
  .object({
    maxResponseTime: z.number(),
    lastModified: z.coerce.date().optional(),
    mealArtist: z.lazy(() => UserCreateNestedOneWithoutShiftsInputObjectSchema),
    order: z.lazy(() => OrderCreateNestedOneWithoutShiftsInputObjectSchema),
    request: z.lazy(() => RequestCreateNestedOneWithoutShiftsInputObjectSchema),
  })
  .strict();

export const ShiftCreateWithoutEventInputObjectSchema = Schema;
