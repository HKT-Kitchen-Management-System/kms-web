import { z } from 'zod';
import { MenuCreateWithoutRequestInputObjectSchema } from './MenuCreateWithoutRequestInput.schema';
import { MenuUncheckedCreateWithoutRequestInputObjectSchema } from './MenuUncheckedCreateWithoutRequestInput.schema';
import { MenuCreateOrConnectWithoutRequestInputObjectSchema } from './MenuCreateOrConnectWithoutRequestInput.schema';
import { MenuCreateManyRequestInputEnvelopeObjectSchema } from './MenuCreateManyRequestInputEnvelope.schema';
import { MenuWhereUniqueInputObjectSchema } from './MenuWhereUniqueInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.MenuUncheckedCreateNestedManyWithoutRequestInput> =
  z
    .object({
      create: z
        .union([
          z.lazy(() => MenuCreateWithoutRequestInputObjectSchema),
          z.lazy(() => MenuCreateWithoutRequestInputObjectSchema).array(),
          z.lazy(() => MenuUncheckedCreateWithoutRequestInputObjectSchema),
          z
            .lazy(() => MenuUncheckedCreateWithoutRequestInputObjectSchema)
            .array(),
        ])
        .optional(),
      connectOrCreate: z
        .union([
          z.lazy(() => MenuCreateOrConnectWithoutRequestInputObjectSchema),
          z
            .lazy(() => MenuCreateOrConnectWithoutRequestInputObjectSchema)
            .array(),
        ])
        .optional(),
      createMany: z
        .lazy(() => MenuCreateManyRequestInputEnvelopeObjectSchema)
        .optional(),
      connect: z
        .union([
          z.lazy(() => MenuWhereUniqueInputObjectSchema),
          z.lazy(() => MenuWhereUniqueInputObjectSchema).array(),
        ])
        .optional(),
    })
    .strict();

export const MenuUncheckedCreateNestedManyWithoutRequestInputObjectSchema =
  Schema;
