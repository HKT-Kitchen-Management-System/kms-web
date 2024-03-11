import { z } from 'zod';
import { RequestUpdateWithoutMenusInputObjectSchema } from './RequestUpdateWithoutMenusInput.schema';
import { RequestUncheckedUpdateWithoutMenusInputObjectSchema } from './RequestUncheckedUpdateWithoutMenusInput.schema';
import { RequestCreateWithoutMenusInputObjectSchema } from './RequestCreateWithoutMenusInput.schema';
import { RequestUncheckedCreateWithoutMenusInputObjectSchema } from './RequestUncheckedCreateWithoutMenusInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.RequestUpsertWithoutMenusInput> = z
  .object({
    update: z.union([
      z.lazy(() => RequestUpdateWithoutMenusInputObjectSchema),
      z.lazy(() => RequestUncheckedUpdateWithoutMenusInputObjectSchema),
    ]),
    create: z.union([
      z.lazy(() => RequestCreateWithoutMenusInputObjectSchema),
      z.lazy(() => RequestUncheckedCreateWithoutMenusInputObjectSchema),
    ]),
  })
  .strict();

export const RequestUpsertWithoutMenusInputObjectSchema = Schema;
