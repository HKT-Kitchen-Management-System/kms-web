import { z } from 'zod';
import { NullableDateTimeFieldUpdateOperationsInputObjectSchema } from './NullableDateTimeFieldUpdateOperationsInput.schema';
import { DateTimeFieldUpdateOperationsInputObjectSchema } from './DateTimeFieldUpdateOperationsInput.schema';
import { EventTypeSchema } from '../enums/EventType.schema';
import { EnumEventTypeFieldUpdateOperationsInputObjectSchema } from './EnumEventTypeFieldUpdateOperationsInput.schema';
import { LocationUpdateOneWithoutEventsNestedInputObjectSchema } from './LocationUpdateOneWithoutEventsNestedInput.schema';
import { OrderUpdateOneRequiredWithoutEventsNestedInputObjectSchema } from './OrderUpdateOneRequiredWithoutEventsNestedInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.EventUpdateWithoutShiftsInput> = z
  .object({
    end: z
      .union([
        z.coerce.date(),
        z.lazy(() => NullableDateTimeFieldUpdateOperationsInputObjectSchema),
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
    location: z
      .lazy(() => LocationUpdateOneWithoutEventsNestedInputObjectSchema)
      .optional(),
    order: z
      .lazy(() => OrderUpdateOneRequiredWithoutEventsNestedInputObjectSchema)
      .optional(),
  })
  .strict();

export const EventUpdateWithoutShiftsInputObjectSchema = Schema;
