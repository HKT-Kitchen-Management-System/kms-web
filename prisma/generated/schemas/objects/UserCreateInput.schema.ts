import { z } from 'zod';
import { RoleSchema } from '../enums/Role.schema';
import { UserTypeSchema } from '../enums/UserType.schema';
import { NotificationCreateNestedManyWithoutToInputObjectSchema } from './NotificationCreateNestedManyWithoutToInput.schema';
import { MealCreateNestedManyWithoutMealArtistsInputObjectSchema } from './MealCreateNestedManyWithoutMealArtistsInput.schema';
import { ShiftCreateNestedManyWithoutMealArtistInputObjectSchema } from './ShiftCreateNestedManyWithoutMealArtistInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.UserCreateInput> = z
  .object({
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
      .lazy(() => NotificationCreateNestedManyWithoutToInputObjectSchema)
      .optional(),
    meals: z
      .lazy(() => MealCreateNestedManyWithoutMealArtistsInputObjectSchema)
      .optional(),
    shifts: z
      .lazy(() => ShiftCreateNestedManyWithoutMealArtistInputObjectSchema)
      .optional(),
  })
  .strict();

export const UserCreateInputObjectSchema = Schema;
