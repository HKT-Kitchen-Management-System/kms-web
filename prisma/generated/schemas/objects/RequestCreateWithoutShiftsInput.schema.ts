import { z } from 'zod';
import { StatusSchema } from '../enums/Status.schema';
import { RequestTypeSchema } from '../enums/RequestType.schema';
import { OrderCreateNestedManyWithoutRequestInputObjectSchema } from './OrderCreateNestedManyWithoutRequestInput.schema';
import { MenuCreateNestedManyWithoutRequestInputObjectSchema } from './MenuCreateNestedManyWithoutRequestInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.RequestCreateWithoutShiftsInput> = z
  .object({
    lastModified: z.coerce.date().optional(),
    status: z.lazy(() => StatusSchema),
    type: z.lazy(() => RequestTypeSchema),
    orders: z
      .lazy(() => OrderCreateNestedManyWithoutRequestInputObjectSchema)
      .optional(),
    menus: z
      .lazy(() => MenuCreateNestedManyWithoutRequestInputObjectSchema)
      .optional(),
  })
  .strict();

export const RequestCreateWithoutShiftsInputObjectSchema = Schema;
