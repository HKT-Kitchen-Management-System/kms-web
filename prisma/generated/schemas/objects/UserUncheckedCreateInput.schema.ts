import { z } from 'zod';
import { RoleSchema } from '../enums/Role.schema';
import { UserTypeSchema } from '../enums/UserType.schema';
import { NotificationUncheckedCreateNestedManyWithoutToInputObjectSchema } from './NotificationUncheckedCreateNestedManyWithoutToInput.schema';
import { MealUncheckedCreateNestedManyWithoutMealArtistsInputObjectSchema } from './MealUncheckedCreateNestedManyWithoutMealArtistsInput.schema';
import { ShiftUncheckedCreateNestedManyWithoutMealArtistInputObjectSchema } from './ShiftUncheckedCreateNestedManyWithoutMealArtistInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.UserUncheckedCreateInput> = z
  .object({
    id: z.number().optional(),
    clerkId: z.string(),
    firstName: z.string().optional().nullable(),
    lastName: z.string().optional().nullable(),
    email: z.string().optional().nullable(),
    internationalPhone: z.string().optional().nullable(),
    role: z
      .lazy(() => RoleSchema)
      .optional()
      .nullable(),
    lastModified: z.coerce.date().optional(),
    picture: z.string().optional().nullable(),
    specialty: z.string().optional().nullable(),
    type: z.lazy(() => UserTypeSchema),
    notifications: z
      .lazy(
        () => NotificationUncheckedCreateNestedManyWithoutToInputObjectSchema,
      )
      .optional(),
    meals: z
      .lazy(
        () => MealUncheckedCreateNestedManyWithoutMealArtistsInputObjectSchema,
      )
      .optional(),
    shifts: z
      .lazy(
        () => ShiftUncheckedCreateNestedManyWithoutMealArtistInputObjectSchema,
      )
      .optional(),
  })
  .strict();

export const UserUncheckedCreateInputObjectSchema = Schema;
