import { z } from 'zod';
import { StatusSchema } from '../enums/Status.schema';
import { RequestTypeSchema } from '../enums/RequestType.schema';
import { MenuUncheckedCreateNestedManyWithoutRequestInputObjectSchema } from './MenuUncheckedCreateNestedManyWithoutRequestInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.RequestUncheckedCreateWithoutShiftsInput> = z
  .object({
    id: z.number().optional(),
    lastModified: z.coerce.date().optional(),
    status: z.lazy(() => StatusSchema),
    orderId: z.number(),
    type: z.lazy(() => RequestTypeSchema),
    menus: z
      .lazy(() => MenuUncheckedCreateNestedManyWithoutRequestInputObjectSchema)
      .optional(),
  })
  .strict();

export const RequestUncheckedCreateWithoutShiftsInputObjectSchema = Schema;
