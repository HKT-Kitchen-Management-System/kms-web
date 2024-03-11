import { z } from 'zod';
import { RoleSchema } from '../enums/Role.schema';
import { UserTypeSchema } from '../enums/UserType.schema';
import { NotificationCreateNestedManyWithoutToInputObjectSchema } from './NotificationCreateNestedManyWithoutToInput.schema';
import { MealCreateNestedManyWithoutMealArtistsInputObjectSchema } from './MealCreateNestedManyWithoutMealArtistsInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.UserCreateWithoutShiftsInput> = z
  .object({
    firstName: z.string(),
    lastName: z.string(),
    email: z.string(),
    internationalPhone: z.string(),
    role: z.lazy(() => RoleSchema),
    lastModified: z.coerce.date().optional(),
    picture: z.string().optional().nullable(),
    specialty: z.string().optional().nullable(),
    type: z.lazy(() => UserTypeSchema),
    notifications: z
      .lazy(() => NotificationCreateNestedManyWithoutToInputObjectSchema)
      .optional(),
    meals: z
      .lazy(() => MealCreateNestedManyWithoutMealArtistsInputObjectSchema)
      .optional(),
  })
  .strict();

export const UserCreateWithoutShiftsInputObjectSchema = Schema;
