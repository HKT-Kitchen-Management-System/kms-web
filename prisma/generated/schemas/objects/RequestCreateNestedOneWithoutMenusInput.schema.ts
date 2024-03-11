import { z } from 'zod';
import { RequestCreateWithoutMenusInputObjectSchema } from './RequestCreateWithoutMenusInput.schema';
import { RequestUncheckedCreateWithoutMenusInputObjectSchema } from './RequestUncheckedCreateWithoutMenusInput.schema';
import { RequestCreateOrConnectWithoutMenusInputObjectSchema } from './RequestCreateOrConnectWithoutMenusInput.schema';
import { RequestWhereUniqueInputObjectSchema } from './RequestWhereUniqueInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.RequestCreateNestedOneWithoutMenusInput> = z
  .object({
    create: z
      .union([
        z.lazy(() => RequestCreateWithoutMenusInputObjectSchema),
        z.lazy(() => RequestUncheckedCreateWithoutMenusInputObjectSchema),
      ])
      .optional(),
    connectOrCreate: z
      .lazy(() => RequestCreateOrConnectWithoutMenusInputObjectSchema)
      .optional(),
    connect: z.lazy(() => RequestWhereUniqueInputObjectSchema).optional(),
  })
  .strict();

export const RequestCreateNestedOneWithoutMenusInputObjectSchema = Schema;
