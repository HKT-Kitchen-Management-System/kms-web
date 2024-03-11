import { z } from 'zod';
import { MenuCreateWithoutOrdersProposedInInputObjectSchema } from './MenuCreateWithoutOrdersProposedInInput.schema';
import { MenuUncheckedCreateWithoutOrdersProposedInInputObjectSchema } from './MenuUncheckedCreateWithoutOrdersProposedInInput.schema';
import { MenuCreateOrConnectWithoutOrdersProposedInInputObjectSchema } from './MenuCreateOrConnectWithoutOrdersProposedInInput.schema';
import { MenuWhereUniqueInputObjectSchema } from './MenuWhereUniqueInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.MenuUncheckedCreateNestedManyWithoutOrdersProposedInInput> =
  z
    .object({
      create: z
        .union([
          z.lazy(() => MenuCreateWithoutOrdersProposedInInputObjectSchema),
          z
            .lazy(() => MenuCreateWithoutOrdersProposedInInputObjectSchema)
            .array(),
          z.lazy(
            () => MenuUncheckedCreateWithoutOrdersProposedInInputObjectSchema,
          ),
          z
            .lazy(
              () => MenuUncheckedCreateWithoutOrdersProposedInInputObjectSchema,
            )
            .array(),
        ])
        .optional(),
      connectOrCreate: z
        .union([
          z.lazy(
            () => MenuCreateOrConnectWithoutOrdersProposedInInputObjectSchema,
          ),
          z
            .lazy(
              () => MenuCreateOrConnectWithoutOrdersProposedInInputObjectSchema,
            )
            .array(),
        ])
        .optional(),
      connect: z
        .union([
          z.lazy(() => MenuWhereUniqueInputObjectSchema),
          z.lazy(() => MenuWhereUniqueInputObjectSchema).array(),
        ])
        .optional(),
    })
    .strict();

export const MenuUncheckedCreateNestedManyWithoutOrdersProposedInInputObjectSchema =
  Schema;
