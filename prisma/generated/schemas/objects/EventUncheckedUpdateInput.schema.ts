import { z } from 'zod';
import { IntFieldUpdateOperationsInputObjectSchema } from './IntFieldUpdateOperationsInput.schema';
import { NullableDateTimeFieldUpdateOperationsInputObjectSchema } from './NullableDateTimeFieldUpdateOperationsInput.schema';
import { NullableIntFieldUpdateOperationsInputObjectSchema } from './NullableIntFieldUpdateOperationsInput.schema';
import { DateTimeFieldUpdateOperationsInputObjectSchema } from './DateTimeFieldUpdateOperationsInput.schema';
import { EventTypeSchema } from '../enums/EventType.schema';
import { EnumEventTypeFieldUpdateOperationsInputObjectSchema } from './EnumEventTypeFieldUpdateOperationsInput.schema';
import { OrderUncheckedUpdateManyWithoutEventNestedInputObjectSchema } from './OrderUncheckedUpdateManyWithoutEventNestedInput.schema';
import { ShiftUncheckedUpdateManyWithoutEventNestedInputObjectSchema } from './ShiftUncheckedUpdateManyWithoutEventNestedInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.EventUncheckedUpdateInput> = z
  .object({
    id: z
      .union([
        z.number(),
        z.lazy(() => IntFieldUpdateOperationsInputObjectSchema),
      ])
      .optional(),
    end: z
      .union([
        z.coerce.date(),
        z.lazy(() => NullableDateTimeFieldUpdateOperationsInputObjectSchema),
      ])
      .optional()
      .nullable(),
    locationId: z
      .union([
        z.number(),
        z.lazy(() => NullableIntFieldUpdateOperationsInputObjectSchema),
      ])
      .optional()
      .nullable(),
    start: z
      .union([
        z.coerce.date(),
        z.lazy(() => DateTimeFieldUpdateOperationsInputObjectSchema),
      ])
      .optional(),
    lastModified: z
      .union([
        z.coerce.date(),
        z.lazy(() => DateTimeFieldUpdateOperationsInputObjectSchema),
      ])
      .optional(),
    type: z
      .union([
        z.lazy(() => EventTypeSchema),
        z.lazy(() => EnumEventTypeFieldUpdateOperationsInputObjectSchema),
      ])
      .optional(),
    orders: z
      .lazy(() => OrderUncheckedUpdateManyWithoutEventNestedInputObjectSchema)
      .optional(),
    shifts: z
      .lazy(() => ShiftUncheckedUpdateManyWithoutEventNestedInputObjectSchema)
      .optional(),
  })
  .strict();

export const EventUncheckedUpdateInputObjectSchema = Schema;
