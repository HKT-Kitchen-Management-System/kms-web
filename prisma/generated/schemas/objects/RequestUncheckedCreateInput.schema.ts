import { z } from 'zod';
import { StatusSchema } from '../enums/Status.schema';
import { RequestTypeSchema } from '../enums/RequestType.schema';
import { OrderUncheckedCreateNestedManyWithoutRequestInputObjectSchema } from './OrderUncheckedCreateNestedManyWithoutRequestInput.schema';
import { ShiftUncheckedCreateNestedManyWithoutRequestInputObjectSchema } from './ShiftUncheckedCreateNestedManyWithoutRequestInput.schema';
import { MenuUncheckedCreateNestedManyWithoutRequestInputObjectSchema } from './MenuUncheckedCreateNestedManyWithoutRequestInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.RequestUncheckedCreateInput> = z
  .object({
    id: z.number().optional(),
    lastModified: z.coerce.date().optional(),
    status: z.lazy(() => StatusSchema),
    type: z.lazy(() => RequestTypeSchema),
    orders: z
      .lazy(() => OrderUncheckedCreateNestedManyWithoutRequestInputObjectSchema)
      .optional(),
    shifts: z
      .lazy(() => ShiftUncheckedCreateNestedManyWithoutRequestInputObjectSchema)
      .optional(),
    menus: z
      .lazy(() => MenuUncheckedCreateNestedManyWithoutRequestInputObjectSchema)
      .optional(),
  })
  .strict();

export const RequestUncheckedCreateInputObjectSchema = Schema;
