import { z } from 'zod';
import { UserWhereUniqueInputObjectSchema } from './UserWhereUniqueInput.schema';
import { UserCreateWithoutMealsInputObjectSchema } from './UserCreateWithoutMealsInput.schema';
import { UserUncheckedCreateWithoutMealsInputObjectSchema } from './UserUncheckedCreateWithoutMealsInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.UserCreateOrConnectWithoutMealsInput> = z
  .object({
    where: z.lazy(() => UserWhereUniqueInputObjectSchema),
    create: z.union([
      z.lazy(() => UserCreateWithoutMealsInputObjectSchema),
      z.lazy(() => UserUncheckedCreateWithoutMealsInputObjectSchema),
    ]),
  })
  .strict();

export const UserCreateOrConnectWithoutMealsInputObjectSchema = Schema;
