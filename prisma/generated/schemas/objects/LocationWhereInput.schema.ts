import { z } from 'zod';
import { IntFilterObjectSchema } from './IntFilter.schema';
import { StringFilterObjectSchema } from './StringFilter.schema';
import { EnumStateFilterObjectSchema } from './EnumStateFilter.schema';
import { StateSchema } from '../enums/State.schema';
import { FloatFilterObjectSchema } from './FloatFilter.schema';
import { DateTimeFilterObjectSchema } from './DateTimeFilter.schema';
import { EventListRelationFilterObjectSchema } from './EventListRelationFilter.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.LocationWhereInput> = z
  .object({
    AND: z
      .union([
        z.lazy(() => LocationWhereInputObjectSchema),
        z.lazy(() => LocationWhereInputObjectSchema).array(),
      ])
      .optional(),
    OR: z
      .lazy(() => LocationWhereInputObjectSchema)
      .array()
      .optional(),
    NOT: z
      .union([
        z.lazy(() => LocationWhereInputObjectSchema),
        z.lazy(() => LocationWhereInputObjectSchema).array(),
      ])
      .optional(),
    id: z.union([z.lazy(() => IntFilterObjectSchema), z.number()]).optional(),
    description: z
      .union([z.lazy(() => StringFilterObjectSchema), z.string()])
      .optional(),
    city: z
      .union([z.lazy(() => StringFilterObjectSchema), z.string()])
      .optional(),
    postCode: z
      .union([z.lazy(() => IntFilterObjectSchema), z.number()])
      .optional(),
    state: z
      .union([
        z.lazy(() => EnumStateFilterObjectSchema),
        z.lazy(() => StateSchema),
      ])
      .optional(),
    street: z
      .union([z.lazy(() => StringFilterObjectSchema), z.string()])
      .optional(),
    lat: z
      .union([z.lazy(() => FloatFilterObjectSchema), z.number()])
      .optional(),
    lng: z
      .union([z.lazy(() => FloatFilterObjectSchema), z.number()])
      .optional(),
    lastModified: z
      .union([z.lazy(() => DateTimeFilterObjectSchema), z.coerce.date()])
      .optional(),
    events: z.lazy(() => EventListRelationFilterObjectSchema).optional(),
  })
  .strict();

export const LocationWhereInputObjectSchema = Schema;
