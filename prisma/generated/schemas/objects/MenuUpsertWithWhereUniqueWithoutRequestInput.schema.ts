import { z } from 'zod';
import { MenuWhereUniqueInputObjectSchema } from './MenuWhereUniqueInput.schema';
import { MenuUpdateWithoutRequestInputObjectSchema } from './MenuUpdateWithoutRequestInput.schema';
import { MenuUncheckedUpdateWithoutRequestInputObjectSchema } from './MenuUncheckedUpdateWithoutRequestInput.schema';
import { MenuCreateWithoutRequestInputObjectSchema } from './MenuCreateWithoutRequestInput.schema';
import { MenuUncheckedCreateWithoutRequestInputObjectSchema } from './MenuUncheckedCreateWithoutRequestInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.MenuUpsertWithWhereUniqueWithoutRequestInput> = z
  .object({
    where: z.lazy(() => MenuWhereUniqueInputObjectSchema),
    update: z.union([
      z.lazy(() => MenuUpdateWithoutRequestInputObjectSchema),
      z.lazy(() => MenuUncheckedUpdateWithoutRequestInputObjectSchema),
    ]),
    create: z.union([
      z.lazy(() => MenuCreateWithoutRequestInputObjectSchema),
      z.lazy(() => MenuUncheckedCreateWithoutRequestInputObjectSchema),
    ]),
  })
  .strict();

export const MenuUpsertWithWhereUniqueWithoutRequestInputObjectSchema = Schema;
