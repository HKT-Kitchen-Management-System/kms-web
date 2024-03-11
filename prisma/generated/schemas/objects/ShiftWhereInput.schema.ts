import { z } from 'zod';
import { IntFilterObjectSchema } from './IntFilter.schema';
import { DateTimeFilterObjectSchema } from './DateTimeFilter.schema';
import { EventRelationFilterObjectSchema } from './EventRelationFilter.schema';
import { EventWhereInputObjectSchema } from './EventWhereInput.schema';
import { UserRelationFilterObjectSchema } from './UserRelationFilter.schema';
import { UserWhereInputObjectSchema } from './UserWhereInput.schema';
import { OrderListRelationFilterObjectSchema } from './OrderListRelationFilter.schema';
import { RequestRelationFilterObjectSchema } from './RequestRelationFilter.schema';
import { RequestWhereInputObjectSchema } from './RequestWhereInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.ShiftWhereInput> = z
  .object({
    AND: z
      .union([
        z.lazy(() => ShiftWhereInputObjectSchema),
        z.lazy(() => ShiftWhereInputObjectSchema).array(),
      ])
      .optional(),
    OR: z
      .lazy(() => ShiftWhereInputObjectSchema)
      .array()
      .optional(),
    NOT: z
      .union([
        z.lazy(() => ShiftWhereInputObjectSchema),
        z.lazy(() => ShiftWhereInputObjectSchema).array(),
      ])
      .optional(),
    id: z.union([z.lazy(() => IntFilterObjectSchema), z.number()]).optional(),
    maxResponseTime: z
      .union([z.lazy(() => IntFilterObjectSchema), z.number()])
      .optional(),
    eventId: z
      .union([z.lazy(() => IntFilterObjectSchema), z.number()])
      .optional(),
    mealArtistId: z
      .union([z.lazy(() => IntFilterObjectSchema), z.number()])
      .optional(),
    requestId: z
      .union([z.lazy(() => IntFilterObjectSchema), z.number()])
      .optional(),
    lastModified: z
      .union([z.lazy(() => DateTimeFilterObjectSchema), z.coerce.date()])
      .optional(),
    event: z
      .union([
        z.lazy(() => EventRelationFilterObjectSchema),
        z.lazy(() => EventWhereInputObjectSchema),
      ])
      .optional(),
    mealArtist: z
      .union([
        z.lazy(() => UserRelationFilterObjectSchema),
        z.lazy(() => UserWhereInputObjectSchema),
      ])
      .optional(),
    orders: z.lazy(() => OrderListRelationFilterObjectSchema).optional(),
    request: z
      .union([
        z.lazy(() => RequestRelationFilterObjectSchema),
        z.lazy(() => RequestWhereInputObjectSchema),
      ])
      .optional(),
  })
  .strict();

export const ShiftWhereInputObjectSchema = Schema;
