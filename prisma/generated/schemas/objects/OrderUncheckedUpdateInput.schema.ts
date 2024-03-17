import { z } from 'zod';
import { IntFieldUpdateOperationsInputObjectSchema } from './IntFieldUpdateOperationsInput.schema';
import { NullableIntFieldUpdateOperationsInputObjectSchema } from './NullableIntFieldUpdateOperationsInput.schema';
import { DateTimeFieldUpdateOperationsInputObjectSchema } from './DateTimeFieldUpdateOperationsInput.schema';
import { OrderStatusSchema } from '../enums/OrderStatus.schema';
import { EnumOrderStatusFieldUpdateOperationsInputObjectSchema } from './EnumOrderStatusFieldUpdateOperationsInput.schema';
import { StringFieldUpdateOperationsInputObjectSchema } from './StringFieldUpdateOperationsInput.schema';
import { EventUncheckedUpdateManyWithoutOrderNestedInputObjectSchema } from './EventUncheckedUpdateManyWithoutOrderNestedInput.schema';
import { RequestUncheckedUpdateManyWithoutOrderNestedInputObjectSchema } from './RequestUncheckedUpdateManyWithoutOrderNestedInput.schema';
import { ShiftUncheckedUpdateManyWithoutOrdersNestedInputObjectSchema } from './ShiftUncheckedUpdateManyWithoutOrdersNestedInput.schema';
import { MenuUncheckedUpdateManyWithoutOrdersProposedInNestedInputObjectSchema } from './MenuUncheckedUpdateManyWithoutOrdersProposedInNestedInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.OrderUncheckedUpdateInput> = z
  .object({
    id: z
      .union([
        z.number(),
        z.lazy(() => IntFieldUpdateOperationsInputObjectSchema),
      ])
      .optional(),
    numberOfPeople: z
      .union([
        z.number(),
        z.lazy(() => IntFieldUpdateOperationsInputObjectSchema),
      ])
      .optional(),
    selectedMenuId: z
      .union([
        z.number(),
        z.lazy(() => NullableIntFieldUpdateOperationsInputObjectSchema),
      ])
      .optional()
      .nullable(),
    customerId: z
      .union([
        z.number(),
        z.lazy(() => IntFieldUpdateOperationsInputObjectSchema),
      ])
      .optional(),
    eventId: z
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
        z.lazy(() => OrderStatusSchema),
        z.lazy(() => EnumOrderStatusFieldUpdateOperationsInputObjectSchema),
      ])
      .optional(),
    message: z
      .union([
        z.string(),
        z.lazy(() => StringFieldUpdateOperationsInputObjectSchema),
      ])
      .optional(),
    dietaryRequirements: z
      .union([
        z.string(),
        z.lazy(() => StringFieldUpdateOperationsInputObjectSchema),
      ])
      .optional(),
    events: z
      .lazy(() => EventUncheckedUpdateManyWithoutOrderNestedInputObjectSchema)
      .optional(),
    requests: z
      .lazy(() => RequestUncheckedUpdateManyWithoutOrderNestedInputObjectSchema)
      .optional(),
    shifts: z
      .lazy(() => ShiftUncheckedUpdateManyWithoutOrdersNestedInputObjectSchema)
      .optional(),
    menuOptions: z
      .lazy(
        () =>
          MenuUncheckedUpdateManyWithoutOrdersProposedInNestedInputObjectSchema,
      )
      .optional(),
  })
  .strict();

export const OrderUncheckedUpdateInputObjectSchema = Schema;
