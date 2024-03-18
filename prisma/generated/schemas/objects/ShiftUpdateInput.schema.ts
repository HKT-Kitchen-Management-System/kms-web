import { z } from 'zod';
import { IntFieldUpdateOperationsInputObjectSchema } from './IntFieldUpdateOperationsInput.schema';
import { DateTimeFieldUpdateOperationsInputObjectSchema } from './DateTimeFieldUpdateOperationsInput.schema';
import { EventUpdateOneRequiredWithoutShiftsNestedInputObjectSchema } from './EventUpdateOneRequiredWithoutShiftsNestedInput.schema';
import { UserUpdateOneRequiredWithoutShiftsNestedInputObjectSchema } from './UserUpdateOneRequiredWithoutShiftsNestedInput.schema';
import { OrderUpdateOneRequiredWithoutShiftsNestedInputObjectSchema } from './OrderUpdateOneRequiredWithoutShiftsNestedInput.schema';
import { RequestUpdateOneRequiredWithoutShiftsNestedInputObjectSchema } from './RequestUpdateOneRequiredWithoutShiftsNestedInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.ShiftUpdateInput> = z
  .object({
    maxResponseTime: z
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
    event: z
      .lazy(() => EventUpdateOneRequiredWithoutShiftsNestedInputObjectSchema)
      .optional(),
    mealArtist: z
      .lazy(() => UserUpdateOneRequiredWithoutShiftsNestedInputObjectSchema)
      .optional(),
    order: z
      .lazy(() => OrderUpdateOneRequiredWithoutShiftsNestedInputObjectSchema)
      .optional(),
    request: z
      .lazy(() => RequestUpdateOneRequiredWithoutShiftsNestedInputObjectSchema)
      .optional(),
  })
  .strict();

export const ShiftUpdateInputObjectSchema = Schema;
