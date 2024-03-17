import { z } from 'zod';
import { RequestWhereUniqueInputObjectSchema } from './RequestWhereUniqueInput.schema';
import { RequestCreateWithoutOrderInputObjectSchema } from './RequestCreateWithoutOrderInput.schema';
import { RequestUncheckedCreateWithoutOrderInputObjectSchema } from './RequestUncheckedCreateWithoutOrderInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.RequestCreateOrConnectWithoutOrderInput> = z
  .object({
    where: z.lazy(() => RequestWhereUniqueInputObjectSchema),
    create: z.union([
      z.lazy(() => RequestCreateWithoutOrderInputObjectSchema),
      z.lazy(() => RequestUncheckedCreateWithoutOrderInputObjectSchema),
    ]),
  })
  .strict();

export const RequestCreateOrConnectWithoutOrderInputObjectSchema = Schema;
