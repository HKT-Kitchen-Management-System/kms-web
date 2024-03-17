import { z } from 'zod';
import { IntFilterObjectSchema } from './IntFilter.schema';
import { DateTimeFilterObjectSchema } from './DateTimeFilter.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.ShiftScalarWhereInput> = z
  .object({
    AND: z
      .union([
        z.lazy(() => ShiftScalarWhereInputObjectSchema),
        z.lazy(() => ShiftScalarWhereInputObjectSchema).array(),
      ])
      .optional(),
    OR: z
      .lazy(() => ShiftScalarWhereInputObjectSchema)
      .array()
      .optional(),
    NOT: z
      .union([
        z.lazy(() => ShiftScalarWhereInputObjectSchema),
        z.lazy(() => ShiftScalarWhereInputObjectSchema).array(),
      ])
      .optional(),
    id: z.union([z.lazy(() => IntFilterObjectSchema), z.number()]).optional(),
    maxResponseTime: z
      .union([z.lazy(() => IntFilterObjectSchema), z.number()])
      .optional(),
    orderId: z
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
  })
  .strict();

export const ShiftScalarWhereInputObjectSchema = Schema;
