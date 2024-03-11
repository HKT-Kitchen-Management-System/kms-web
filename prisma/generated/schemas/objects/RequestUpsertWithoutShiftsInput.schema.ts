import { z } from 'zod';
import { RequestUpdateWithoutShiftsInputObjectSchema } from './RequestUpdateWithoutShiftsInput.schema';
import { RequestUncheckedUpdateWithoutShiftsInputObjectSchema } from './RequestUncheckedUpdateWithoutShiftsInput.schema';
import { RequestCreateWithoutShiftsInputObjectSchema } from './RequestCreateWithoutShiftsInput.schema';
import { RequestUncheckedCreateWithoutShiftsInputObjectSchema } from './RequestUncheckedCreateWithoutShiftsInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.RequestUpsertWithoutShiftsInput> = z
  .object({
    update: z.union([
      z.lazy(() => RequestUpdateWithoutShiftsInputObjectSchema),
      z.lazy(() => RequestUncheckedUpdateWithoutShiftsInputObjectSchema),
    ]),
    create: z.union([
      z.lazy(() => RequestCreateWithoutShiftsInputObjectSchema),
      z.lazy(() => RequestUncheckedCreateWithoutShiftsInputObjectSchema),
    ]),
  })
  .strict();

export const RequestUpsertWithoutShiftsInputObjectSchema = Schema;
