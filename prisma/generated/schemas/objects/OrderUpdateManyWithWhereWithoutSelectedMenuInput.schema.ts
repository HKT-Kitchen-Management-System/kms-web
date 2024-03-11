import { z } from 'zod';
import { OrderScalarWhereInputObjectSchema } from './OrderScalarWhereInput.schema';
import { OrderUpdateManyMutationInputObjectSchema } from './OrderUpdateManyMutationInput.schema';
import { OrderUncheckedUpdateManyWithoutOrdersSelectedInInputObjectSchema } from './OrderUncheckedUpdateManyWithoutOrdersSelectedInInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.OrderUpdateManyWithWhereWithoutSelectedMenuInput> =
  z
    .object({
      where: z.lazy(() => OrderScalarWhereInputObjectSchema),
      data: z.union([
        z.lazy(() => OrderUpdateManyMutationInputObjectSchema),
        z.lazy(
          () =>
            OrderUncheckedUpdateManyWithoutOrdersSelectedInInputObjectSchema,
        ),
      ]),
    })
    .strict();

export const OrderUpdateManyWithWhereWithoutSelectedMenuInputObjectSchema =
  Schema;
