import { z } from 'zod';
import { IntFieldUpdateOperationsInputObjectSchema } from './IntFieldUpdateOperationsInput.schema';
import { StringFieldUpdateOperationsInputObjectSchema } from './StringFieldUpdateOperationsInput.schema';
import { FloatFieldUpdateOperationsInputObjectSchema } from './FloatFieldUpdateOperationsInput.schema';
import { NullableIntFieldUpdateOperationsInputObjectSchema } from './NullableIntFieldUpdateOperationsInput.schema';
import { DateTimeFieldUpdateOperationsInputObjectSchema } from './DateTimeFieldUpdateOperationsInput.schema';
import { MealUncheckedUpdateManyWithoutMenusNestedInputObjectSchema } from './MealUncheckedUpdateManyWithoutMenusNestedInput.schema';
import { OrderUncheckedUpdateManyWithoutSelectedMenuNestedInputObjectSchema } from './OrderUncheckedUpdateManyWithoutSelectedMenuNestedInput.schema';
import { OrderUncheckedUpdateManyWithoutMenuOptionsNestedInputObjectSchema } from './OrderUncheckedUpdateManyWithoutMenuOptionsNestedInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.MenuUncheckedUpdateInput> = z
  .object({
    id: z
      .union([
        z.number(),
        z.lazy(() => IntFieldUpdateOperationsInputObjectSchema),
      ])
      .optional(),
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
    requestId: z
      .union([
        z.number(),
        z.lazy(() => NullableIntFieldUpdateOperationsInputObjectSchema),
      ])
      .optional()
      .nullable(),
    lastModified: z
      .union([
        z.coerce.date(),
        z.lazy(() => DateTimeFieldUpdateOperationsInputObjectSchema),
      ])
      .optional(),
    items: z
      .lazy(() => MealUncheckedUpdateManyWithoutMenusNestedInputObjectSchema)
      .optional(),
    ordersSelectedIn: z
      .lazy(
        () =>
          OrderUncheckedUpdateManyWithoutSelectedMenuNestedInputObjectSchema,
      )
      .optional(),
    ordersProposedIn: z
      .lazy(
        () => OrderUncheckedUpdateManyWithoutMenuOptionsNestedInputObjectSchema,
      )
      .optional(),
  })
  .strict();

export const MenuUncheckedUpdateInputObjectSchema = Schema;
