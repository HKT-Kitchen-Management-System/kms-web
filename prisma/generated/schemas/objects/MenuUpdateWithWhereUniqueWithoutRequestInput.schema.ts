import { z } from 'zod';
import { MenuWhereUniqueInputObjectSchema } from './MenuWhereUniqueInput.schema';
import { MenuUpdateWithoutRequestInputObjectSchema } from './MenuUpdateWithoutRequestInput.schema';
import { MenuUncheckedUpdateWithoutRequestInputObjectSchema } from './MenuUncheckedUpdateWithoutRequestInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.MenuUpdateWithWhereUniqueWithoutRequestInput> = z
  .object({
    where: z.lazy(() => MenuWhereUniqueInputObjectSchema),
    data: z.union([
      z.lazy(() => MenuUpdateWithoutRequestInputObjectSchema),
      z.lazy(() => MenuUncheckedUpdateWithoutRequestInputObjectSchema),
    ]),
  })
  .strict();

export const MenuUpdateWithWhereUniqueWithoutRequestInputObjectSchema = Schema;
