import { z } from 'zod';
import { OrderScalarWhereInputObjectSchema } from './OrderScalarWhereInput.schema';
import { OrderUpdateManyMutationInputObjectSchema } from './OrderUpdateManyMutationInput.schema';
import { OrderUncheckedUpdateManyWithoutOrdersProposedInInputObjectSchema } from './OrderUncheckedUpdateManyWithoutOrdersProposedInInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.OrderUpdateManyWithWhereWithoutMenuOptionsInput> =
  z
    .object({
      where: z.lazy(() => OrderScalarWhereInputObjectSchema),
      data: z.union([
        z.lazy(() => OrderUpdateManyMutationInputObjectSchema),
        z.lazy(
          () =>
            OrderUncheckedUpdateManyWithoutOrdersProposedInInputObjectSchema,
        ),
      ]),
    })
    .strict();

export const OrderUpdateManyWithWhereWithoutMenuOptionsInputObjectSchema =
  Schema;
