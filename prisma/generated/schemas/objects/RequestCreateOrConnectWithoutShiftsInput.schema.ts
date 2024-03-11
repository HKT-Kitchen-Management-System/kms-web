import { z } from 'zod';
import { RequestWhereUniqueInputObjectSchema } from './RequestWhereUniqueInput.schema';
import { RequestCreateWithoutShiftsInputObjectSchema } from './RequestCreateWithoutShiftsInput.schema';
import { RequestUncheckedCreateWithoutShiftsInputObjectSchema } from './RequestUncheckedCreateWithoutShiftsInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.RequestCreateOrConnectWithoutShiftsInput> = z
  .object({
    where: z.lazy(() => RequestWhereUniqueInputObjectSchema),
    create: z.union([
      z.lazy(() => RequestCreateWithoutShiftsInputObjectSchema),
      z.lazy(() => RequestUncheckedCreateWithoutShiftsInputObjectSchema),
    ]),
  })
  .strict();

export const RequestCreateOrConnectWithoutShiftsInputObjectSchema = Schema;
