import { z } from 'zod';
import { RequestWhereUniqueInputObjectSchema } from './RequestWhereUniqueInput.schema';
import { RequestUpdateWithoutOrderInputObjectSchema } from './RequestUpdateWithoutOrderInput.schema';
import { RequestUncheckedUpdateWithoutOrderInputObjectSchema } from './RequestUncheckedUpdateWithoutOrderInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.RequestUpdateWithWhereUniqueWithoutOrderInput> =
  z
    .object({
      where: z.lazy(() => RequestWhereUniqueInputObjectSchema),
      data: z.union([
        z.lazy(() => RequestUpdateWithoutOrderInputObjectSchema),
        z.lazy(() => RequestUncheckedUpdateWithoutOrderInputObjectSchema),
      ]),
    })
    .strict();

export const RequestUpdateWithWhereUniqueWithoutOrderInputObjectSchema = Schema;
