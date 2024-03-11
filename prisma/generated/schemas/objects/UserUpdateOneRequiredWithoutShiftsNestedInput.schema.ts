import { z } from 'zod';
import { UserCreateWithoutShiftsInputObjectSchema } from './UserCreateWithoutShiftsInput.schema';
import { UserUncheckedCreateWithoutShiftsInputObjectSchema } from './UserUncheckedCreateWithoutShiftsInput.schema';
import { UserCreateOrConnectWithoutShiftsInputObjectSchema } from './UserCreateOrConnectWithoutShiftsInput.schema';
import { UserUpsertWithoutShiftsInputObjectSchema } from './UserUpsertWithoutShiftsInput.schema';
import { UserWhereUniqueInputObjectSchema } from './UserWhereUniqueInput.schema';
import { UserUpdateWithoutShiftsInputObjectSchema } from './UserUpdateWithoutShiftsInput.schema';
import { UserUncheckedUpdateWithoutShiftsInputObjectSchema } from './UserUncheckedUpdateWithoutShiftsInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.UserUpdateOneRequiredWithoutShiftsNestedInput> =
  z
    .object({
      create: z
        .union([
          z.lazy(() => UserCreateWithoutShiftsInputObjectSchema),
          z.lazy(() => UserUncheckedCreateWithoutShiftsInputObjectSchema),
        ])
        .optional(),
      connectOrCreate: z
        .lazy(() => UserCreateOrConnectWithoutShiftsInputObjectSchema)
        .optional(),
      upsert: z.lazy(() => UserUpsertWithoutShiftsInputObjectSchema).optional(),
      connect: z.lazy(() => UserWhereUniqueInputObjectSchema).optional(),
      update: z
        .union([
          z.lazy(() => UserUpdateWithoutShiftsInputObjectSchema),
          z.lazy(() => UserUncheckedUpdateWithoutShiftsInputObjectSchema),
        ])
        .optional(),
    })
    .strict();

export const UserUpdateOneRequiredWithoutShiftsNestedInputObjectSchema = Schema;
