import { z } from 'zod';
import { UserWhereUniqueInputObjectSchema } from './UserWhereUniqueInput.schema';
import { UserUpdateWithoutMealsInputObjectSchema } from './UserUpdateWithoutMealsInput.schema';
import { UserUncheckedUpdateWithoutMealsInputObjectSchema } from './UserUncheckedUpdateWithoutMealsInput.schema';
import { UserCreateWithoutMealsInputObjectSchema } from './UserCreateWithoutMealsInput.schema';
import { UserUncheckedCreateWithoutMealsInputObjectSchema } from './UserUncheckedCreateWithoutMealsInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.UserUpsertWithWhereUniqueWithoutMealsInput> = z
  .object({
    where: z.lazy(() => UserWhereUniqueInputObjectSchema),
    update: z.union([
      z.lazy(() => UserUpdateWithoutMealsInputObjectSchema),
      z.lazy(() => UserUncheckedUpdateWithoutMealsInputObjectSchema),
    ]),
    create: z.union([
      z.lazy(() => UserCreateWithoutMealsInputObjectSchema),
      z.lazy(() => UserUncheckedCreateWithoutMealsInputObjectSchema),
    ]),
  })
  .strict();

export const UserUpsertWithWhereUniqueWithoutMealsInputObjectSchema = Schema;
