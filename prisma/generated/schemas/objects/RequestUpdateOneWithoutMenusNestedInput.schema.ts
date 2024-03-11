import { z } from 'zod';
import { RequestCreateWithoutMenusInputObjectSchema } from './RequestCreateWithoutMenusInput.schema';
import { RequestUncheckedCreateWithoutMenusInputObjectSchema } from './RequestUncheckedCreateWithoutMenusInput.schema';
import { RequestCreateOrConnectWithoutMenusInputObjectSchema } from './RequestCreateOrConnectWithoutMenusInput.schema';
import { RequestUpsertWithoutMenusInputObjectSchema } from './RequestUpsertWithoutMenusInput.schema';
import { RequestWhereUniqueInputObjectSchema } from './RequestWhereUniqueInput.schema';
import { RequestUpdateWithoutMenusInputObjectSchema } from './RequestUpdateWithoutMenusInput.schema';
import { RequestUncheckedUpdateWithoutMenusInputObjectSchema } from './RequestUncheckedUpdateWithoutMenusInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.RequestUpdateOneWithoutMenusNestedInput> = z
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
    upsert: z.lazy(() => RequestUpsertWithoutMenusInputObjectSchema).optional(),
    disconnect: z.boolean().optional(),
    delete: z.boolean().optional(),
    connect: z.lazy(() => RequestWhereUniqueInputObjectSchema).optional(),
    update: z
      .union([
        z.lazy(() => RequestUpdateWithoutMenusInputObjectSchema),
        z.lazy(() => RequestUncheckedUpdateWithoutMenusInputObjectSchema),
      ])
      .optional(),
  })
  .strict();

export const RequestUpdateOneWithoutMenusNestedInputObjectSchema = Schema;
