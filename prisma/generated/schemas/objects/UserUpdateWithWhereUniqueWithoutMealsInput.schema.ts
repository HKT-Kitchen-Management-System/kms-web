import { z } from 'zod';
import { UserWhereUniqueInputObjectSchema } from './UserWhereUniqueInput.schema';
import { UserUpdateWithoutMealsInputObjectSchema } from './UserUpdateWithoutMealsInput.schema';
import { UserUncheckedUpdateWithoutMealsInputObjectSchema } from './UserUncheckedUpdateWithoutMealsInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.UserUpdateWithWhereUniqueWithoutMealsInput> = z
  .object({
    where: z.lazy(() => UserWhereUniqueInputObjectSchema),
    data: z.union([
      z.lazy(() => UserUpdateWithoutMealsInputObjectSchema),
      z.lazy(() => UserUncheckedUpdateWithoutMealsInputObjectSchema),
    ]),
  })
  .strict();

export const UserUpdateWithWhereUniqueWithoutMealsInputObjectSchema = Schema;
