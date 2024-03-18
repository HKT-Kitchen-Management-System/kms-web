import { z } from 'zod';
import { IntWithAggregatesFilterObjectSchema } from './IntWithAggregatesFilter.schema';
import { DateTimeWithAggregatesFilterObjectSchema } from './DateTimeWithAggregatesFilter.schema';
import { EnumStatusWithAggregatesFilterObjectSchema } from './EnumStatusWithAggregatesFilter.schema';
import { StatusSchema } from '../enums/Status.schema';
import { EnumRequestTypeWithAggregatesFilterObjectSchema } from './EnumRequestTypeWithAggregatesFilter.schema';
import { RequestTypeSchema } from '../enums/RequestType.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.RequestScalarWhereWithAggregatesInput> = z
  .object({
    AND: z
      .union([
        z.lazy(() => RequestScalarWhereWithAggregatesInputObjectSchema),
        z.lazy(() => RequestScalarWhereWithAggregatesInputObjectSchema).array(),
      ])
      .optional(),
    OR: z
      .lazy(() => RequestScalarWhereWithAggregatesInputObjectSchema)
      .array()
      .optional(),
    NOT: z
      .union([
        z.lazy(() => RequestScalarWhereWithAggregatesInputObjectSchema),
        z.lazy(() => RequestScalarWhereWithAggregatesInputObjectSchema).array(),
      ])
      .optional(),
    id: z
      .union([z.lazy(() => IntWithAggregatesFilterObjectSchema), z.number()])
      .optional(),
    lastModified: z
      .union([
        z.lazy(() => DateTimeWithAggregatesFilterObjectSchema),
        z.coerce.date(),
      ])
      .optional(),
    status: z
      .union([
        z.lazy(() => EnumStatusWithAggregatesFilterObjectSchema),
        z.lazy(() => StatusSchema),
      ])
      .optional(),
    orderId: z
      .union([z.lazy(() => IntWithAggregatesFilterObjectSchema), z.number()])
      .optional(),
    type: z
      .union([
        z.lazy(() => EnumRequestTypeWithAggregatesFilterObjectSchema),
        z.lazy(() => RequestTypeSchema),
      ])
      .optional(),
  })
  .strict();

export const RequestScalarWhereWithAggregatesInputObjectSchema = Schema;
