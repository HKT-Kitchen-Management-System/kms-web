import { z } from 'zod';
import { UserUpdateWithoutShiftsInputObjectSchema } from './UserUpdateWithoutShiftsInput.schema';
import { UserUncheckedUpdateWithoutShiftsInputObjectSchema } from './UserUncheckedUpdateWithoutShiftsInput.schema';
import { UserCreateWithoutShiftsInputObjectSchema } from './UserCreateWithoutShiftsInput.schema';
import { UserUncheckedCreateWithoutShiftsInputObjectSchema } from './UserUncheckedCreateWithoutShiftsInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.UserUpsertWithoutShiftsInput> = z
  .object({
    update: z.union([
      z.lazy(() => UserUpdateWithoutShiftsInputObjectSchema),
      z.lazy(() => UserUncheckedUpdateWithoutShiftsInputObjectSchema),
    ]),
    create: z.union([
      z.lazy(() => UserCreateWithoutShiftsInputObjectSchema),
      z.lazy(() => UserUncheckedCreateWithoutShiftsInputObjectSchema),
    ]),
  })
  .strict();

export const UserUpsertWithoutShiftsInputObjectSchema = Schema;
