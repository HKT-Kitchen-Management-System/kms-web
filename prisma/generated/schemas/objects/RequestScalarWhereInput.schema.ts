import { z } from 'zod';
import { IntFilterObjectSchema } from './IntFilter.schema';
import { DateTimeFilterObjectSchema } from './DateTimeFilter.schema';
import { EnumStatusFilterObjectSchema } from './EnumStatusFilter.schema';
import { StatusSchema } from '../enums/Status.schema';
import { EnumRequestTypeFilterObjectSchema } from './EnumRequestTypeFilter.schema';
import { RequestTypeSchema } from '../enums/RequestType.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.RequestScalarWhereInput> = z
  .object({
    AND: z
      .union([
        z.lazy(() => RequestScalarWhereInputObjectSchema),
        z.lazy(() => RequestScalarWhereInputObjectSchema).array(),
      ])
      .optional(),
    OR: z
      .lazy(() => RequestScalarWhereInputObjectSchema)
      .array()
      .optional(),
    NOT: z
      .union([
        z.lazy(() => RequestScalarWhereInputObjectSchema),
        z.lazy(() => RequestScalarWhereInputObjectSchema).array(),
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
  })
  .strict();

export const RequestScalarWhereInputObjectSchema = Schema;
