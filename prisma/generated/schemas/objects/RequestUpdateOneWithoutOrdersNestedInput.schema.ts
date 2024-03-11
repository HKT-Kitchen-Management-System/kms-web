import { z } from 'zod';
import { RequestCreateWithoutOrdersInputObjectSchema } from './RequestCreateWithoutOrdersInput.schema';
import { RequestUncheckedCreateWithoutOrdersInputObjectSchema } from './RequestUncheckedCreateWithoutOrdersInput.schema';
import { RequestCreateOrConnectWithoutOrdersInputObjectSchema } from './RequestCreateOrConnectWithoutOrdersInput.schema';
import { RequestUpsertWithoutOrdersInputObjectSchema } from './RequestUpsertWithoutOrdersInput.schema';
import { RequestWhereUniqueInputObjectSchema } from './RequestWhereUniqueInput.schema';
import { RequestUpdateWithoutOrdersInputObjectSchema } from './RequestUpdateWithoutOrdersInput.schema';
import { RequestUncheckedUpdateWithoutOrdersInputObjectSchema } from './RequestUncheckedUpdateWithoutOrdersInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.RequestUpdateOneWithoutOrdersNestedInput> = z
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
    upsert: z
      .lazy(() => RequestUpsertWithoutOrdersInputObjectSchema)
      .optional(),
    disconnect: z.boolean().optional(),
    delete: z.boolean().optional(),
    connect: z.lazy(() => RequestWhereUniqueInputObjectSchema).optional(),
    update: z
      .union([
        z.lazy(() => RequestUpdateWithoutOrdersInputObjectSchema),
        z.lazy(() => RequestUncheckedUpdateWithoutOrdersInputObjectSchema),
      ])
      .optional(),
  })
  .strict();

export const RequestUpdateOneWithoutOrdersNestedInputObjectSchema = Schema;
