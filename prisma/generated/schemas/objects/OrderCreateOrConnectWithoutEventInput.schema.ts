import { z } from 'zod';
import { OrderWhereUniqueInputObjectSchema } from './OrderWhereUniqueInput.schema';
import { OrderCreateWithoutEventInputObjectSchema } from './OrderCreateWithoutEventInput.schema';
import { OrderUncheckedCreateWithoutEventInputObjectSchema } from './OrderUncheckedCreateWithoutEventInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.OrderCreateOrConnectWithoutEventInput> = z
  .object({
    where: z.lazy(() => OrderWhereUniqueInputObjectSchema),
    create: z.union([
      z.lazy(() => OrderCreateWithoutEventInputObjectSchema),
      z.lazy(() => OrderUncheckedCreateWithoutEventInputObjectSchema),
    ]),
  })
  .strict();

export const OrderCreateOrConnectWithoutEventInputObjectSchema = Schema;
