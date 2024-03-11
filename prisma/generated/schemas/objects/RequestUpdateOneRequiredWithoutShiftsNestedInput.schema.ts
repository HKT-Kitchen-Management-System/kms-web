import { z } from 'zod';
import { RequestCreateWithoutShiftsInputObjectSchema } from './RequestCreateWithoutShiftsInput.schema';
import { RequestUncheckedCreateWithoutShiftsInputObjectSchema } from './RequestUncheckedCreateWithoutShiftsInput.schema';
import { RequestCreateOrConnectWithoutShiftsInputObjectSchema } from './RequestCreateOrConnectWithoutShiftsInput.schema';
import { RequestUpsertWithoutShiftsInputObjectSchema } from './RequestUpsertWithoutShiftsInput.schema';
import { RequestWhereUniqueInputObjectSchema } from './RequestWhereUniqueInput.schema';
import { RequestUpdateWithoutShiftsInputObjectSchema } from './RequestUpdateWithoutShiftsInput.schema';
import { RequestUncheckedUpdateWithoutShiftsInputObjectSchema } from './RequestUncheckedUpdateWithoutShiftsInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.RequestUpdateOneRequiredWithoutShiftsNestedInput> =
  z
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
      upsert: z
        .lazy(() => RequestUpsertWithoutShiftsInputObjectSchema)
        .optional(),
      connect: z.lazy(() => RequestWhereUniqueInputObjectSchema).optional(),
      update: z
        .union([
          z.lazy(() => RequestUpdateWithoutShiftsInputObjectSchema),
          z.lazy(() => RequestUncheckedUpdateWithoutShiftsInputObjectSchema),
        ])
        .optional(),
    })
    .strict();

export const RequestUpdateOneRequiredWithoutShiftsNestedInputObjectSchema =
  Schema;
