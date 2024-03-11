import { z } from 'zod';
import { CustomerCreateWithoutOrdersInputObjectSchema } from './CustomerCreateWithoutOrdersInput.schema';
import { CustomerUncheckedCreateWithoutOrdersInputObjectSchema } from './CustomerUncheckedCreateWithoutOrdersInput.schema';
import { CustomerCreateOrConnectWithoutOrdersInputObjectSchema } from './CustomerCreateOrConnectWithoutOrdersInput.schema';
import { CustomerWhereUniqueInputObjectSchema } from './CustomerWhereUniqueInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.CustomerCreateNestedOneWithoutOrdersInput> = z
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
    connect: z.lazy(() => CustomerWhereUniqueInputObjectSchema).optional(),
  })
  .strict();

export const CustomerCreateNestedOneWithoutOrdersInputObjectSchema = Schema;
