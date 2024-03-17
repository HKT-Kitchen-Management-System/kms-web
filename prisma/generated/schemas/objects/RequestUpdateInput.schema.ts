import { z } from 'zod';
import { DateTimeFieldUpdateOperationsInputObjectSchema } from './DateTimeFieldUpdateOperationsInput.schema';
import { StatusSchema } from '../enums/Status.schema';
import { EnumStatusFieldUpdateOperationsInputObjectSchema } from './EnumStatusFieldUpdateOperationsInput.schema';
import { RequestTypeSchema } from '../enums/RequestType.schema';
import { EnumRequestTypeFieldUpdateOperationsInputObjectSchema } from './EnumRequestTypeFieldUpdateOperationsInput.schema';
import { OrderUpdateOneRequiredWithoutRequestsNestedInputObjectSchema } from './OrderUpdateOneRequiredWithoutRequestsNestedInput.schema';
import { ShiftUpdateManyWithoutRequestNestedInputObjectSchema } from './ShiftUpdateManyWithoutRequestNestedInput.schema';
import { MenuUpdateManyWithoutRequestNestedInputObjectSchema } from './MenuUpdateManyWithoutRequestNestedInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.RequestUpdateInput> = z
  .object({
    lastModified: z
      .union([
        z.coerce.date(),
        z.lazy(() => DateTimeFieldUpdateOperationsInputObjectSchema),
      ])
      .optional(),
    status: z
      .union([
        z.lazy(() => StatusSchema),
        z.lazy(() => EnumStatusFieldUpdateOperationsInputObjectSchema),
      ])
      .optional(),
    type: z
      .union([
        z.lazy(() => RequestTypeSchema),
        z.lazy(() => EnumRequestTypeFieldUpdateOperationsInputObjectSchema),
      ])
      .optional(),
    order: z
      .lazy(() => OrderUpdateOneRequiredWithoutRequestsNestedInputObjectSchema)
      .optional(),
    shifts: z
      .lazy(() => ShiftUpdateManyWithoutRequestNestedInputObjectSchema)
      .optional(),
    menus: z
      .lazy(() => MenuUpdateManyWithoutRequestNestedInputObjectSchema)
      .optional(),
  })
  .strict();

export const RequestUpdateInputObjectSchema = Schema;
