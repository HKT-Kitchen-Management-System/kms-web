import { z } from 'zod';
import { RequestUpdateWithoutOrdersInputObjectSchema } from './RequestUpdateWithoutOrdersInput.schema';
import { RequestUncheckedUpdateWithoutOrdersInputObjectSchema } from './RequestUncheckedUpdateWithoutOrdersInput.schema';
import { RequestCreateWithoutOrdersInputObjectSchema } from './RequestCreateWithoutOrdersInput.schema';
import { RequestUncheckedCreateWithoutOrdersInputObjectSchema } from './RequestUncheckedCreateWithoutOrdersInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.RequestUpsertWithoutOrdersInput> = z
  .object({
    update: z.union([
      z.lazy(() => RequestUpdateWithoutOrdersInputObjectSchema),
      z.lazy(() => RequestUncheckedUpdateWithoutOrdersInputObjectSchema),
    ]),
    create: z.union([
      z.lazy(() => RequestCreateWithoutOrdersInputObjectSchema),
      z.lazy(() => RequestUncheckedCreateWithoutOrdersInputObjectSchema),
    ]),
  })
  .strict();

export const RequestUpsertWithoutOrdersInputObjectSchema = Schema;
