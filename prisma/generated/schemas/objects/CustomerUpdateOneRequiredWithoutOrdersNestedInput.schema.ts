import { z } from 'zod';
import { CustomerCreateWithoutOrdersInputObjectSchema } from './CustomerCreateWithoutOrdersInput.schema';
import { CustomerUncheckedCreateWithoutOrdersInputObjectSchema } from './CustomerUncheckedCreateWithoutOrdersInput.schema';
import { CustomerCreateOrConnectWithoutOrdersInputObjectSchema } from './CustomerCreateOrConnectWithoutOrdersInput.schema';
import { CustomerUpsertWithoutOrdersInputObjectSchema } from './CustomerUpsertWithoutOrdersInput.schema';
import { CustomerWhereUniqueInputObjectSchema } from './CustomerWhereUniqueInput.schema';
import { CustomerUpdateWithoutOrdersInputObjectSchema } from './CustomerUpdateWithoutOrdersInput.schema';
import { CustomerUncheckedUpdateWithoutOrdersInputObjectSchema } from './CustomerUncheckedUpdateWithoutOrdersInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.CustomerUpdateOneRequiredWithoutOrdersNestedInput> =
  z
    .object({
      create: z
        .union([
          z.lazy(() => CustomerCreateWithoutOrdersInputObjectSchema),
          z.lazy(() => CustomerUncheckedCreateWithoutOrdersInputObjectSchema),
        ])
        .optional(),
      connectOrCreate: z
        .lazy(() => CustomerCreateOrConnectWithoutOrdersInputObjectSchema)
        .optional(),
      upsert: z
        .lazy(() => CustomerUpsertWithoutOrdersInputObjectSchema)
        .optional(),
      connect: z.lazy(() => CustomerWhereUniqueInputObjectSchema).optional(),
      update: z
        .union([
          z.lazy(() => CustomerUpdateWithoutOrdersInputObjectSchema),
          z.lazy(() => CustomerUncheckedUpdateWithoutOrdersInputObjectSchema),
        ])
        .optional(),
    })
    .strict();

export const CustomerUpdateOneRequiredWithoutOrdersNestedInputObjectSchema =
  Schema;
