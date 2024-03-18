import { z } from 'zod';
import { RequestCreateWithoutOrderInputObjectSchema } from './RequestCreateWithoutOrderInput.schema';
import { RequestUncheckedCreateWithoutOrderInputObjectSchema } from './RequestUncheckedCreateWithoutOrderInput.schema';
import { RequestCreateOrConnectWithoutOrderInputObjectSchema } from './RequestCreateOrConnectWithoutOrderInput.schema';
import { RequestCreateManyOrderInputEnvelopeObjectSchema } from './RequestCreateManyOrderInputEnvelope.schema';
import { RequestWhereUniqueInputObjectSchema } from './RequestWhereUniqueInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.RequestUncheckedCreateNestedManyWithoutOrderInput> =
  z
    .object({
      create: z
        .union([
          z.lazy(() => RequestCreateWithoutOrderInputObjectSchema),
          z.lazy(() => RequestCreateWithoutOrderInputObjectSchema).array(),
          z.lazy(() => RequestUncheckedCreateWithoutOrderInputObjectSchema),
          z
            .lazy(() => RequestUncheckedCreateWithoutOrderInputObjectSchema)
            .array(),
        ])
        .optional(),
      connectOrCreate: z
        .union([
          z.lazy(() => RequestCreateOrConnectWithoutOrderInputObjectSchema),
          z
            .lazy(() => RequestCreateOrConnectWithoutOrderInputObjectSchema)
            .array(),
        ])
        .optional(),
      createMany: z
        .lazy(() => RequestCreateManyOrderInputEnvelopeObjectSchema)
        .optional(),
      connect: z
        .union([
          z.lazy(() => RequestWhereUniqueInputObjectSchema),
          z.lazy(() => RequestWhereUniqueInputObjectSchema).array(),
        ])
        .optional(),
    })
    .strict();

export const RequestUncheckedCreateNestedManyWithoutOrderInputObjectSchema =
  Schema;
