import { z } from 'zod';
import { UserWhereUniqueInputObjectSchema } from './UserWhereUniqueInput.schema';
import { UserCreateWithoutShiftsInputObjectSchema } from './UserCreateWithoutShiftsInput.schema';
import { UserUncheckedCreateWithoutShiftsInputObjectSchema } from './UserUncheckedCreateWithoutShiftsInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.UserCreateOrConnectWithoutShiftsInput> = z
  .object({
    where: z.lazy(() => UserWhereUniqueInputObjectSchema),
    create: z.union([
      z.lazy(() => UserCreateWithoutShiftsInputObjectSchema),
      z.lazy(() => UserUncheckedCreateWithoutShiftsInputObjectSchema),
    ]),
  })
  .strict();

export const UserCreateOrConnectWithoutShiftsInputObjectSchema = Schema;
