import { z } from 'zod';
import { StringFieldUpdateOperationsInputObjectSchema } from './StringFieldUpdateOperationsInput.schema';
import { FloatFieldUpdateOperationsInputObjectSchema } from './FloatFieldUpdateOperationsInput.schema';
import { DateTimeFieldUpdateOperationsInputObjectSchema } from './DateTimeFieldUpdateOperationsInput.schema';
import { MealUpdateManyWithoutMenusNestedInputObjectSchema } from './MealUpdateManyWithoutMenusNestedInput.schema';
import { RequestUpdateOneWithoutMenusNestedInputObjectSchema } from './RequestUpdateOneWithoutMenusNestedInput.schema';
import { OrderUpdateManyWithoutSelectedMenuNestedInputObjectSchema } from './OrderUpdateManyWithoutSelectedMenuNestedInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.MenuUpdateWithoutOrdersProposedInInput> = z
  .object({
    description: z
      .union([
        z.string(),
        z.lazy(() => StringFieldUpdateOperationsInputObjectSchema),
      ])
      .optional(),
    name: z
      .union([
        z.string(),
        z.lazy(() => StringFieldUpdateOperationsInputObjectSchema),
      ])
      .optional(),
    lowPrice: z
      .union([
        z.number(),
        z.lazy(() => FloatFieldUpdateOperationsInputObjectSchema),
      ])
      .optional(),
    highPrice: z
      .union([
        z.number(),
        z.lazy(() => FloatFieldUpdateOperationsInputObjectSchema),
      ])
      .optional(),
    price: z
      .union([
        z.number(),
        z.lazy(() => FloatFieldUpdateOperationsInputObjectSchema),
      ])
      .optional(),
    lastModified: z
      .union([
        z.coerce.date(),
        z.lazy(() => DateTimeFieldUpdateOperationsInputObjectSchema),
      ])
      .optional(),
    items: z
      .lazy(() => MealUpdateManyWithoutMenusNestedInputObjectSchema)
      .optional(),
    request: z
      .lazy(() => RequestUpdateOneWithoutMenusNestedInputObjectSchema)
      .optional(),
    ordersSelectedIn: z
      .lazy(() => OrderUpdateManyWithoutSelectedMenuNestedInputObjectSchema)
      .optional(),
  })
  .strict();

export const MenuUpdateWithoutOrdersProposedInInputObjectSchema = Schema;
