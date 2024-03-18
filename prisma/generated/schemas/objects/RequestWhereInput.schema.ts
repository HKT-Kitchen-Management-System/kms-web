import { z } from 'zod';
import { IntFilterObjectSchema } from './IntFilter.schema';
import { DateTimeFilterObjectSchema } from './DateTimeFilter.schema';
import { EnumStatusFilterObjectSchema } from './EnumStatusFilter.schema';
import { StatusSchema } from '../enums/Status.schema';
import { EnumRequestTypeFilterObjectSchema } from './EnumRequestTypeFilter.schema';
import { RequestTypeSchema } from '../enums/RequestType.schema';
import { OrderRelationFilterObjectSchema } from './OrderRelationFilter.schema';
import { OrderWhereInputObjectSchema } from './OrderWhereInput.schema';
import { ShiftListRelationFilterObjectSchema } from './ShiftListRelationFilter.schema';
import { MenuListRelationFilterObjectSchema } from './MenuListRelationFilter.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.RequestWhereInput> = z
  .object({
    AND: z
      .union([
        z.lazy(() => RequestWhereInputObjectSchema),
        z.lazy(() => RequestWhereInputObjectSchema).array(),
      ])
      .optional(),
    OR: z
      .lazy(() => RequestWhereInputObjectSchema)
      .array()
      .optional(),
    NOT: z
      .union([
        z.lazy(() => RequestWhereInputObjectSchema),
        z.lazy(() => RequestWhereInputObjectSchema).array(),
      ])
      .optional(),
    id: z.union([z.lazy(() => IntFilterObjectSchema), z.number()]).optional(),
    lastModified: z
      .union([z.lazy(() => DateTimeFilterObjectSchema), z.coerce.date()])
      .optional(),
    status: z
      .union([
        z.lazy(() => EnumStatusFilterObjectSchema),
        z.lazy(() => StatusSchema),
      ])
      .optional(),
    orderId: z
      .union([z.lazy(() => IntFilterObjectSchema), z.number()])
      .optional(),
    type: z
      .union([
        z.lazy(() => EnumRequestTypeFilterObjectSchema),
        z.lazy(() => RequestTypeSchema),
      ])
      .optional(),
    order: z
      .union([
        z.lazy(() => OrderRelationFilterObjectSchema),
        z.lazy(() => OrderWhereInputObjectSchema),
      ])
      .optional(),
    shifts: z.lazy(() => ShiftListRelationFilterObjectSchema).optional(),
    menus: z.lazy(() => MenuListRelationFilterObjectSchema).optional(),
  })
  .strict();

export const RequestWhereInputObjectSchema = Schema;
