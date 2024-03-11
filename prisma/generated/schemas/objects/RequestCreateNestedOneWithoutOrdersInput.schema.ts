import { z } from 'zod';
import { RequestCreateWithoutOrdersInputObjectSchema } from './RequestCreateWithoutOrdersInput.schema';
import { RequestUncheckedCreateWithoutOrdersInputObjectSchema } from './RequestUncheckedCreateWithoutOrdersInput.schema';
import { RequestCreateOrConnectWithoutOrdersInputObjectSchema } from './RequestCreateOrConnectWithoutOrdersInput.schema';
import { RequestWhereUniqueInputObjectSchema } from './RequestWhereUniqueInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.RequestCreateNestedOneWithoutOrdersInput> = z
  .object({
    create: z
      .union([
        z.lazy(() => RequestCreateWithoutOrdersInputObjectSchema),
        z.lazy(() => RequestUncheckedCreateWithoutOrdersInputObjectSchema),
      ])
      .optional(),
    connectOrCreate: z
      .lazy(() => RequestCreateOrConnectWithoutOrdersInputObjectSchema)
      .optional(),
    connect: z.lazy(() => RequestWhereUniqueInputObjectSchema).optional(),
  })
  .strict();

export const RequestCreateNestedOneWithoutOrdersInputObjectSchema = Schema;
