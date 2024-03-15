import { z } from 'zod';
import { IntFilterObjectSchema } from './IntFilter.schema';
import { IntNullableFilterObjectSchema } from './IntNullableFilter.schema';
import { DateTimeFilterObjectSchema } from './DateTimeFilter.schema';
import { EnumOrderStatusFilterObjectSchema } from './EnumOrderStatusFilter.schema';
import { OrderStatusSchema } from '../enums/OrderStatus.schema';
import { StringFilterObjectSchema } from './StringFilter.schema';
import { CustomerRelationFilterObjectSchema } from './CustomerRelationFilter.schema';
import { CustomerWhereInputObjectSchema } from './CustomerWhereInput.schema';
import { EventRelationFilterObjectSchema } from './EventRelationFilter.schema';
import { EventWhereInputObjectSchema } from './EventWhereInput.schema';
import { RequestRelationFilterObjectSchema } from './RequestRelationFilter.schema';
import { RequestWhereInputObjectSchema } from './RequestWhereInput.schema';
import { ShiftListRelationFilterObjectSchema } from './ShiftListRelationFilter.schema';
import { MenuRelationFilterObjectSchema } from './MenuRelationFilter.schema';
import { MenuWhereInputObjectSchema } from './MenuWhereInput.schema';
import { MenuListRelationFilterObjectSchema } from './MenuListRelationFilter.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.OrderWhereInput> = z
  .object({
    AND: z
      .union([
        z.lazy(() => OrderWhereInputObjectSchema),
        z.lazy(() => OrderWhereInputObjectSchema).array(),
      ])
      .optional(),
    OR: z
      .lazy(() => OrderWhereInputObjectSchema)
      .array()
      .optional(),
    NOT: z
      .union([
        z.lazy(() => OrderWhereInputObjectSchema),
        z.lazy(() => OrderWhereInputObjectSchema).array(),
      ])
      .optional(),
    id: z.union([z.lazy(() => IntFilterObjectSchema), z.number()]).optional(),
    numberOfPeople: z
      .union([z.lazy(() => IntFilterObjectSchema), z.number()])
      .optional(),
    selectedMenuId: z
      .union([z.lazy(() => IntNullableFilterObjectSchema), z.number()])
      .optional()
      .nullable(),
    requestId: z
      .union([z.lazy(() => IntNullableFilterObjectSchema), z.number()])
      .optional()
      .nullable(),
    customerId: z
      .union([z.lazy(() => IntFilterObjectSchema), z.number()])
      .optional(),
    eventId: z
      .union([z.lazy(() => IntFilterObjectSchema), z.number()])
      .optional(),
    lastModified: z
      .union([z.lazy(() => DateTimeFilterObjectSchema), z.coerce.date()])
      .optional(),
    status: z
      .union([
        z.lazy(() => EnumOrderStatusFilterObjectSchema),
        z.lazy(() => OrderStatusSchema),
      ])
      .optional(),
    message: z
      .union([z.lazy(() => StringFilterObjectSchema), z.string()])
      .optional(),
    dietaryRequirements: z
      .union([z.lazy(() => StringFilterObjectSchema), z.string()])
      .optional(),
    customer: z
      .union([
        z.lazy(() => CustomerRelationFilterObjectSchema),
        z.lazy(() => CustomerWhereInputObjectSchema),
      ])
      .optional(),
    event: z
      .union([
        z.lazy(() => EventRelationFilterObjectSchema),
        z.lazy(() => EventWhereInputObjectSchema),
      ])
      .optional(),
    request: z
      .union([
        z.lazy(() => RequestRelationFilterObjectSchema),
        z.lazy(() => RequestWhereInputObjectSchema),
      ])
      .optional()
      .nullable(),
    shifts: z.lazy(() => ShiftListRelationFilterObjectSchema).optional(),
    selectedMenu: z
      .union([
        z.lazy(() => MenuRelationFilterObjectSchema),
        z.lazy(() => MenuWhereInputObjectSchema),
      ])
      .optional()
      .nullable(),
    menuOptions: z.lazy(() => MenuListRelationFilterObjectSchema).optional(),
  })
  .strict();

export const OrderWhereInputObjectSchema = Schema;
