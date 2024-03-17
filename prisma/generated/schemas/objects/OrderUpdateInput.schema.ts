import { z } from 'zod';
import { IntFieldUpdateOperationsInputObjectSchema } from './IntFieldUpdateOperationsInput.schema';
import { DateTimeFieldUpdateOperationsInputObjectSchema } from './DateTimeFieldUpdateOperationsInput.schema';
import { OrderStatusSchema } from '../enums/OrderStatus.schema';
import { EnumOrderStatusFieldUpdateOperationsInputObjectSchema } from './EnumOrderStatusFieldUpdateOperationsInput.schema';
import { StringFieldUpdateOperationsInputObjectSchema } from './StringFieldUpdateOperationsInput.schema';
import { CustomerUpdateOneRequiredWithoutOrdersNestedInputObjectSchema } from './CustomerUpdateOneRequiredWithoutOrdersNestedInput.schema';
import { EventUpdateManyWithoutOrderNestedInputObjectSchema } from './EventUpdateManyWithoutOrderNestedInput.schema';
import { RequestUpdateManyWithoutOrderNestedInputObjectSchema } from './RequestUpdateManyWithoutOrderNestedInput.schema';
import { ShiftUpdateManyWithoutOrdersNestedInputObjectSchema } from './ShiftUpdateManyWithoutOrdersNestedInput.schema';
import { MenuUpdateOneWithoutOrdersSelectedInNestedInputObjectSchema } from './MenuUpdateOneWithoutOrdersSelectedInNestedInput.schema';
import { MenuUpdateManyWithoutOrdersProposedInNestedInputObjectSchema } from './MenuUpdateManyWithoutOrdersProposedInNestedInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.OrderUpdateInput> = z
  .object({
    numberOfPeople: z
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
    customer: z
      .lazy(() => CustomerUpdateOneRequiredWithoutOrdersNestedInputObjectSchema)
      .optional(),
    events: z
      .lazy(() => EventUpdateManyWithoutOrderNestedInputObjectSchema)
      .optional(),
    requests: z
      .lazy(() => RequestUpdateManyWithoutOrderNestedInputObjectSchema)
      .optional(),
    shifts: z
      .lazy(() => ShiftUpdateManyWithoutOrdersNestedInputObjectSchema)
      .optional(),
    selectedMenu: z
      .lazy(() => MenuUpdateOneWithoutOrdersSelectedInNestedInputObjectSchema)
      .optional(),
    menuOptions: z
      .lazy(() => MenuUpdateManyWithoutOrdersProposedInNestedInputObjectSchema)
      .optional(),
  })
  .strict();

export const OrderUpdateInputObjectSchema = Schema;
