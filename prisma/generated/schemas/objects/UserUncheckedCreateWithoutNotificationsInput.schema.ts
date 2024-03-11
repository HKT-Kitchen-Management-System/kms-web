import { z } from 'zod';
import { RoleSchema } from '../enums/Role.schema';
import { UserTypeSchema } from '../enums/UserType.schema';
import { MealUncheckedCreateNestedManyWithoutMealArtistsInputObjectSchema } from './MealUncheckedCreateNestedManyWithoutMealArtistsInput.schema';
import { ShiftUncheckedCreateNestedManyWithoutMealArtistInputObjectSchema } from './ShiftUncheckedCreateNestedManyWithoutMealArtistInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.UserUncheckedCreateWithoutNotificationsInput> = z
  .object({
    id: z.number().optional(),
    firstName: z.string(),
    lastName: z.string(),
    email: z.string(),
    internationalPhone: z.string(),
    role: z.lazy(() => RoleSchema),
    lastModified: z.coerce.date().optional(),
    picture: z.string().optional().nullable(),
    specialty: z.string().optional().nullable(),
    type: z.lazy(() => UserTypeSchema),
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

export const UserUncheckedCreateWithoutNotificationsInputObjectSchema = Schema;
