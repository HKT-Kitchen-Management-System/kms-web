import { z } from 'zod';
import { UserCreateWithoutMealsInputObjectSchema } from './UserCreateWithoutMealsInput.schema';
import { UserUncheckedCreateWithoutMealsInputObjectSchema } from './UserUncheckedCreateWithoutMealsInput.schema';
import { UserCreateOrConnectWithoutMealsInputObjectSchema } from './UserCreateOrConnectWithoutMealsInput.schema';
import { UserUpsertWithWhereUniqueWithoutMealsInputObjectSchema } from './UserUpsertWithWhereUniqueWithoutMealsInput.schema';
import { UserWhereUniqueInputObjectSchema } from './UserWhereUniqueInput.schema';
import { UserUpdateWithWhereUniqueWithoutMealsInputObjectSchema } from './UserUpdateWithWhereUniqueWithoutMealsInput.schema';
import { UserUpdateManyWithWhereWithoutMealsInputObjectSchema } from './UserUpdateManyWithWhereWithoutMealsInput.schema';
import { UserScalarWhereInputObjectSchema } from './UserScalarWhereInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.UserUncheckedUpdateManyWithoutMealsNestedInput> =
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
      upsert: z
        .union([
          z.lazy(() => UserUpsertWithWhereUniqueWithoutMealsInputObjectSchema),
          z
            .lazy(() => UserUpsertWithWhereUniqueWithoutMealsInputObjectSchema)
            .array(),
        ])
        .optional(),
      set: z
        .union([
          z.lazy(() => UserWhereUniqueInputObjectSchema),
          z.lazy(() => UserWhereUniqueInputObjectSchema).array(),
        ])
        .optional(),
      disconnect: z
        .union([
          z.lazy(() => UserWhereUniqueInputObjectSchema),
          z.lazy(() => UserWhereUniqueInputObjectSchema).array(),
        ])
        .optional(),
      delete: z
        .union([
          z.lazy(() => UserWhereUniqueInputObjectSchema),
          z.lazy(() => UserWhereUniqueInputObjectSchema).array(),
        ])
        .optional(),
      connect: z
        .union([
          z.lazy(() => UserWhereUniqueInputObjectSchema),
          z.lazy(() => UserWhereUniqueInputObjectSchema).array(),
        ])
        .optional(),
      update: z
        .union([
          z.lazy(() => UserUpdateWithWhereUniqueWithoutMealsInputObjectSchema),
          z
            .lazy(() => UserUpdateWithWhereUniqueWithoutMealsInputObjectSchema)
            .array(),
        ])
        .optional(),
      updateMany: z
        .union([
          z.lazy(() => UserUpdateManyWithWhereWithoutMealsInputObjectSchema),
          z
            .lazy(() => UserUpdateManyWithWhereWithoutMealsInputObjectSchema)
            .array(),
        ])
        .optional(),
      deleteMany: z
        .union([
          z.lazy(() => UserScalarWhereInputObjectSchema),
          z.lazy(() => UserScalarWhereInputObjectSchema).array(),
        ])
        .optional(),
    })
    .strict();

export const UserUncheckedUpdateManyWithoutMealsNestedInputObjectSchema =
  Schema;
