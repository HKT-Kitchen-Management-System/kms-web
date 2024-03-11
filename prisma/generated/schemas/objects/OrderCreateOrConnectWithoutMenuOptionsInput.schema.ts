import { z } from 'zod';
import { OrderWhereUniqueInputObjectSchema } from './OrderWhereUniqueInput.schema';
import { OrderCreateWithoutMenuOptionsInputObjectSchema } from './OrderCreateWithoutMenuOptionsInput.schema';
import { OrderUncheckedCreateWithoutMenuOptionsInputObjectSchema } from './OrderUncheckedCreateWithoutMenuOptionsInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.OrderCreateOrConnectWithoutMenuOptionsInput> = z
  .object({
    where: z.lazy(() => OrderWhereUniqueInputObjectSchema),
    create: z.union([
      z.lazy(() => OrderCreateWithoutMenuOptionsInputObjectSchema),
      z.lazy(() => OrderUncheckedCreateWithoutMenuOptionsInputObjectSchema),
    ]),
  })
  .strict();

export const OrderCreateOrConnectWithoutMenuOptionsInputObjectSchema = Schema;
