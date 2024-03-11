import { z } from 'zod';
import { IntFieldUpdateOperationsInputObjectSchema } from './IntFieldUpdateOperationsInput.schema';
import { DateTimeFieldUpdateOperationsInputObjectSchema } from './DateTimeFieldUpdateOperationsInput.schema';
import { StatusSchema } from '../enums/Status.schema';
import { EnumStatusFieldUpdateOperationsInputObjectSchema } from './EnumStatusFieldUpdateOperationsInput.schema';
import { RequestTypeSchema } from '../enums/RequestType.schema';
import { EnumRequestTypeFieldUpdateOperationsInputObjectSchema } from './EnumRequestTypeFieldUpdateOperationsInput.schema';
import { OrderUncheckedUpdateManyWithoutRequestNestedInputObjectSchema } from './OrderUncheckedUpdateManyWithoutRequestNestedInput.schema';
import { ShiftUncheckedUpdateManyWithoutRequestNestedInputObjectSchema } from './ShiftUncheckedUpdateManyWithoutRequestNestedInput.schema';
import { MenuUncheckedUpdateManyWithoutRequestNestedInputObjectSchema } from './MenuUncheckedUpdateManyWithoutRequestNestedInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.RequestUncheckedUpdateInput> = z
  .object({
    id: z
      .union([
        z.number(),
        z.lazy(() => IntFieldUpdateOperationsInputObjectSchema),
      ])
      .optional(),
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
    orders: z
      .lazy(() => OrderUncheckedUpdateManyWithoutRequestNestedInputObjectSchema)
      .optional(),
    shifts: z
      .lazy(() => ShiftUncheckedUpdateManyWithoutRequestNestedInputObjectSchema)
      .optional(),
    menus: z
      .lazy(() => MenuUncheckedUpdateManyWithoutRequestNestedInputObjectSchema)
      .optional(),
  })
  .strict();

export const RequestUncheckedUpdateInputObjectSchema = Schema;
