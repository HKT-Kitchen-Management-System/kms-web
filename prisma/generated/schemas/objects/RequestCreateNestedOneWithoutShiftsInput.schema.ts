import { z } from 'zod';
import { RequestCreateWithoutShiftsInputObjectSchema } from './RequestCreateWithoutShiftsInput.schema';
import { RequestUncheckedCreateWithoutShiftsInputObjectSchema } from './RequestUncheckedCreateWithoutShiftsInput.schema';
import { RequestCreateOrConnectWithoutShiftsInputObjectSchema } from './RequestCreateOrConnectWithoutShiftsInput.schema';
import { RequestWhereUniqueInputObjectSchema } from './RequestWhereUniqueInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.RequestCreateNestedOneWithoutShiftsInput> = z
  .object({
    create: z
      .union([
        z.lazy(() => RequestCreateWithoutShiftsInputObjectSchema),
        z.lazy(() => RequestUncheckedCreateWithoutShiftsInputObjectSchema),
      ])
      .optional(),
    connectOrCreate: z
      .lazy(() => RequestCreateOrConnectWithoutShiftsInputObjectSchema)
      .optional(),
    connect: z.lazy(() => RequestWhereUniqueInputObjectSchema).optional(),
  })
  .strict();

export const RequestCreateNestedOneWithoutShiftsInputObjectSchema = Schema;
