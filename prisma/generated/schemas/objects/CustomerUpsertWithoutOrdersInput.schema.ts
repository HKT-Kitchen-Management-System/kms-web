import { z } from 'zod';
import { CustomerUpdateWithoutOrdersInputObjectSchema } from './CustomerUpdateWithoutOrdersInput.schema';
import { CustomerUncheckedUpdateWithoutOrdersInputObjectSchema } from './CustomerUncheckedUpdateWithoutOrdersInput.schema';
import { CustomerCreateWithoutOrdersInputObjectSchema } from './CustomerCreateWithoutOrdersInput.schema';
import { CustomerUncheckedCreateWithoutOrdersInputObjectSchema } from './CustomerUncheckedCreateWithoutOrdersInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.CustomerUpsertWithoutOrdersInput> = z
  .object({
    update: z.union([
      z.lazy(() => CustomerUpdateWithoutOrdersInputObjectSchema),
      z.lazy(() => CustomerUncheckedUpdateWithoutOrdersInputObjectSchema),
    ]),
    create: z.union([
      z.lazy(() => CustomerCreateWithoutOrdersInputObjectSchema),
      z.lazy(() => CustomerUncheckedCreateWithoutOrdersInputObjectSchema),
    ]),
  })
  .strict();

export const CustomerUpsertWithoutOrdersInputObjectSchema = Schema;
