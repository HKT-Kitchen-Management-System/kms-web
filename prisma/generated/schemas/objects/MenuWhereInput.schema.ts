import { z } from 'zod';
import { IntFilterObjectSchema } from './IntFilter.schema';
import { StringFilterObjectSchema } from './StringFilter.schema';
import { FloatFilterObjectSchema } from './FloatFilter.schema';
import { IntNullableFilterObjectSchema } from './IntNullableFilter.schema';
import { DateTimeFilterObjectSchema } from './DateTimeFilter.schema';
import { MealListRelationFilterObjectSchema } from './MealListRelationFilter.schema';
import { RequestRelationFilterObjectSchema } from './RequestRelationFilter.schema';
import { RequestWhereInputObjectSchema } from './RequestWhereInput.schema';
import { OrderListRelationFilterObjectSchema } from './OrderListRelationFilter.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.MenuWhereInput> = z
  .object({
    AND: z
      .union([
        z.lazy(() => MenuWhereInputObjectSchema),
        z.lazy(() => MenuWhereInputObjectSchema).array(),
      ])
      .optional(),
    OR: z
      .lazy(() => MenuWhereInputObjectSchema)
      .array()
      .optional(),
    NOT: z
      .union([
        z.lazy(() => MenuWhereInputObjectSchema),
        z.lazy(() => MenuWhereInputObjectSchema).array(),
      ])
      .optional(),
    id: z.union([z.lazy(() => IntFilterObjectSchema), z.number()]).optional(),
    description: z
      .union([z.lazy(() => StringFilterObjectSchema), z.string()])
      .optional(),
    name: z
      .union([z.lazy(() => StringFilterObjectSchema), z.string()])
      .optional(),
    lowPrice: z
      .union([z.lazy(() => FloatFilterObjectSchema), z.number()])
      .optional(),
    highPrice: z
      .union([z.lazy(() => FloatFilterObjectSchema), z.number()])
      .optional(),
    price: z
      .union([z.lazy(() => FloatFilterObjectSchema), z.number()])
      .optional(),
    requestId: z
      .union([z.lazy(() => IntNullableFilterObjectSchema), z.number()])
      .optional()
      .nullable(),
    lastModified: z
      .union([z.lazy(() => DateTimeFilterObjectSchema), z.coerce.date()])
      .optional(),
    items: z.lazy(() => MealListRelationFilterObjectSchema).optional(),
    request: z
      .union([
        z.lazy(() => RequestRelationFilterObjectSchema),
        z.lazy(() => RequestWhereInputObjectSchema),
      ])
      .optional()
      .nullable(),
    ordersSelectedIn: z
      .lazy(() => OrderListRelationFilterObjectSchema)
      .optional(),
    ordersProposedIn: z
      .lazy(() => OrderListRelationFilterObjectSchema)
      .optional(),
  })
  .strict();

export const MenuWhereInputObjectSchema = Schema;
