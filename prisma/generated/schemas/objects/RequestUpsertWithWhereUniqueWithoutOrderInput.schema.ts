import { z } from 'zod';
import { RequestWhereUniqueInputObjectSchema } from './RequestWhereUniqueInput.schema';
import { RequestUpdateWithoutOrderInputObjectSchema } from './RequestUpdateWithoutOrderInput.schema';
import { RequestUncheckedUpdateWithoutOrderInputObjectSchema } from './RequestUncheckedUpdateWithoutOrderInput.schema';
import { RequestCreateWithoutOrderInputObjectSchema } from './RequestCreateWithoutOrderInput.schema';
import { RequestUncheckedCreateWithoutOrderInputObjectSchema } from './RequestUncheckedCreateWithoutOrderInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.RequestUpsertWithWhereUniqueWithoutOrderInput> =
  z
    .object({
      where: z.lazy(() => RequestWhereUniqueInputObjectSchema),
      update: z.union([
        z.lazy(() => RequestUpdateWithoutOrderInputObjectSchema),
        z.lazy(() => RequestUncheckedUpdateWithoutOrderInputObjectSchema),
      ]),
      create: z.union([
        z.lazy(() => RequestCreateWithoutOrderInputObjectSchema),
        z.lazy(() => RequestUncheckedCreateWithoutOrderInputObjectSchema),
      ]),
    })
    .strict();

export const RequestUpsertWithWhereUniqueWithoutOrderInputObjectSchema = Schema;
