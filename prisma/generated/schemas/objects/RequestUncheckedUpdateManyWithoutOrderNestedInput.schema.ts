import { z } from 'zod';
import { RequestCreateWithoutOrderInputObjectSchema } from './RequestCreateWithoutOrderInput.schema';
import { RequestUncheckedCreateWithoutOrderInputObjectSchema } from './RequestUncheckedCreateWithoutOrderInput.schema';
import { RequestCreateOrConnectWithoutOrderInputObjectSchema } from './RequestCreateOrConnectWithoutOrderInput.schema';
import { RequestUpsertWithWhereUniqueWithoutOrderInputObjectSchema } from './RequestUpsertWithWhereUniqueWithoutOrderInput.schema';
import { RequestCreateManyOrderInputEnvelopeObjectSchema } from './RequestCreateManyOrderInputEnvelope.schema';
import { RequestWhereUniqueInputObjectSchema } from './RequestWhereUniqueInput.schema';
import { RequestUpdateWithWhereUniqueWithoutOrderInputObjectSchema } from './RequestUpdateWithWhereUniqueWithoutOrderInput.schema';
import { RequestUpdateManyWithWhereWithoutOrderInputObjectSchema } from './RequestUpdateManyWithWhereWithoutOrderInput.schema';
import { RequestScalarWhereInputObjectSchema } from './RequestScalarWhereInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.RequestUncheckedUpdateManyWithoutOrderNestedInput> =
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
      upsert: z
        .union([
          z.lazy(
            () => RequestUpsertWithWhereUniqueWithoutOrderInputObjectSchema,
          ),
          z
            .lazy(
              () => RequestUpsertWithWhereUniqueWithoutOrderInputObjectSchema,
            )
            .array(),
        ])
        .optional(),
      createMany: z
        .lazy(() => RequestCreateManyOrderInputEnvelopeObjectSchema)
        .optional(),
      set: z
        .union([
          z.lazy(() => RequestWhereUniqueInputObjectSchema),
          z.lazy(() => RequestWhereUniqueInputObjectSchema).array(),
        ])
        .optional(),
      disconnect: z
        .union([
          z.lazy(() => RequestWhereUniqueInputObjectSchema),
          z.lazy(() => RequestWhereUniqueInputObjectSchema).array(),
        ])
        .optional(),
      delete: z
        .union([
          z.lazy(() => RequestWhereUniqueInputObjectSchema),
          z.lazy(() => RequestWhereUniqueInputObjectSchema).array(),
        ])
        .optional(),
      connect: z
        .union([
          z.lazy(() => RequestWhereUniqueInputObjectSchema),
          z.lazy(() => RequestWhereUniqueInputObjectSchema).array(),
        ])
        .optional(),
      update: z
        .union([
          z.lazy(
            () => RequestUpdateWithWhereUniqueWithoutOrderInputObjectSchema,
          ),
          z
            .lazy(
              () => RequestUpdateWithWhereUniqueWithoutOrderInputObjectSchema,
            )
            .array(),
        ])
        .optional(),
      updateMany: z
        .union([
          z.lazy(() => RequestUpdateManyWithWhereWithoutOrderInputObjectSchema),
          z
            .lazy(() => RequestUpdateManyWithWhereWithoutOrderInputObjectSchema)
            .array(),
        ])
        .optional(),
      deleteMany: z
        .union([
          z.lazy(() => RequestScalarWhereInputObjectSchema),
          z.lazy(() => RequestScalarWhereInputObjectSchema).array(),
        ])
        .optional(),
    })
    .strict();

export const RequestUncheckedUpdateManyWithoutOrderNestedInputObjectSchema =
  Schema;
