import { z } from 'zod';
import { UserCreateWithoutShiftsInputObjectSchema } from './UserCreateWithoutShiftsInput.schema';
import { UserUncheckedCreateWithoutShiftsInputObjectSchema } from './UserUncheckedCreateWithoutShiftsInput.schema';
import { UserCreateOrConnectWithoutShiftsInputObjectSchema } from './UserCreateOrConnectWithoutShiftsInput.schema';
import { UserWhereUniqueInputObjectSchema } from './UserWhereUniqueInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.UserCreateNestedOneWithoutShiftsInput> = z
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
    connect: z.lazy(() => UserWhereUniqueInputObjectSchema).optional(),
  })
  .strict();

export const UserCreateNestedOneWithoutShiftsInputObjectSchema = Schema;
