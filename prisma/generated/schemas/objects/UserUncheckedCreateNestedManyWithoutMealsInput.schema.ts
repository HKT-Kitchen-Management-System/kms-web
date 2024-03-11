import { z } from 'zod';
import { UserCreateWithoutMealsInputObjectSchema } from './UserCreateWithoutMealsInput.schema';
import { UserUncheckedCreateWithoutMealsInputObjectSchema } from './UserUncheckedCreateWithoutMealsInput.schema';
import { UserCreateOrConnectWithoutMealsInputObjectSchema } from './UserCreateOrConnectWithoutMealsInput.schema';
import { UserWhereUniqueInputObjectSchema } from './UserWhereUniqueInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.UserUncheckedCreateNestedManyWithoutMealsInput> =
  z
    .object({
      create: z
        .union([
          z.lazy(() => UserCreateWithoutMealsInputObjectSchema),
          z.lazy(() => UserCreateWithoutMealsInputObjectSchema).array(),
          z.lazy(() => UserUncheckedCreateWithoutMealsInputObjectSchema),
          z
            .lazy(() => UserUncheckedCreateWithoutMealsInputObjectSchema)
            .array(),
        ])
        .optional(),
      connectOrCreate: z
        .union([
          z.lazy(() => UserCreateOrConnectWithoutMealsInputObjectSchema),
          z
            .lazy(() => UserCreateOrConnectWithoutMealsInputObjectSchema)
            .array(),
        ])
        .optional(),
      connect: z
        .union([
          z.lazy(() => UserWhereUniqueInputObjectSchema),
          z.lazy(() => UserWhereUniqueInputObjectSchema).array(),
        ])
        .optional(),
    })
    .strict();

export const UserUncheckedCreateNestedManyWithoutMealsInputObjectSchema =
  Schema;
