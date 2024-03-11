import { z } from 'zod';
import { RequestWhereUniqueInputObjectSchema } from './RequestWhereUniqueInput.schema';
import { RequestCreateWithoutOrdersInputObjectSchema } from './RequestCreateWithoutOrdersInput.schema';
import { RequestUncheckedCreateWithoutOrdersInputObjectSchema } from './RequestUncheckedCreateWithoutOrdersInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.RequestCreateOrConnectWithoutOrdersInput> = z
  .object({
    where: z.lazy(() => RequestWhereUniqueInputObjectSchema),
    create: z.union([
      z.lazy(() => RequestCreateWithoutOrdersInputObjectSchema),
      z.lazy(() => RequestUncheckedCreateWithoutOrdersInputObjectSchema),
    ]),
  })
  .strict();

export const RequestCreateOrConnectWithoutOrdersInputObjectSchema = Schema;
