import { z } from 'zod';
import { IntFilterObjectSchema } from './IntFilter.schema';
import { StringFilterObjectSchema } from './StringFilter.schema';
import { DateTimeFilterObjectSchema } from './DateTimeFilter.schema';
import { UserListRelationFilterObjectSchema } from './UserListRelationFilter.schema';
import { MenuListRelationFilterObjectSchema } from './MenuListRelationFilter.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.MealWhereInput> = z
  .object({
    AND: z
      .union([
        z.lazy(() => MealWhereInputObjectSchema),
        z.lazy(() => MealWhereInputObjectSchema).array(),
      ])
      .optional(),
    OR: z
      .lazy(() => MealWhereInputObjectSchema)
      .array()
      .optional(),
    NOT: z
      .union([
        z.lazy(() => MealWhereInputObjectSchema),
        z.lazy(() => MealWhereInputObjectSchema).array(),
      ])
      .optional(),
    id: z.union([z.lazy(() => IntFilterObjectSchema), z.number()]).optional(),
    description: z
      .union([z.lazy(() => StringFilterObjectSchema), z.string()])
      .optional(),
    name: z
      .union([z.lazy(() => StringFilterObjectSchema), z.string()])
      .optional(),
    quantity: z
      .union([z.lazy(() => IntFilterObjectSchema), z.number()])
      .optional(),
    lastModified: z
      .union([z.lazy(() => DateTimeFilterObjectSchema), z.coerce.date()])
      .optional(),
    picture: z
      .union([z.lazy(() => StringFilterObjectSchema), z.string()])
      .optional(),
    mealArtists: z.lazy(() => UserListRelationFilterObjectSchema).optional(),
    menus: z.lazy(() => MenuListRelationFilterObjectSchema).optional(),
  })
  .strict();

export const MealWhereInputObjectSchema = Schema;
