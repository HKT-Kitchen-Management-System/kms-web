import { z } from 'zod';
import { RequestWhereUniqueInputObjectSchema } from './RequestWhereUniqueInput.schema';
import { RequestCreateWithoutMenusInputObjectSchema } from './RequestCreateWithoutMenusInput.schema';
import { RequestUncheckedCreateWithoutMenusInputObjectSchema } from './RequestUncheckedCreateWithoutMenusInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.RequestCreateOrConnectWithoutMenusInput> = z
  .object({
    where: z.lazy(() => RequestWhereUniqueInputObjectSchema),
    create: z.union([
      z.lazy(() => RequestCreateWithoutMenusInputObjectSchema),
      z.lazy(() => RequestUncheckedCreateWithoutMenusInputObjectSchema),
    ]),
  })
  .strict();

export const RequestCreateOrConnectWithoutMenusInputObjectSchema = Schema;
