import { z } from 'zod';
import { MenuWhereUniqueInputObjectSchema } from './MenuWhereUniqueInput.schema';
import { MenuUpdateWithoutItemsInputObjectSchema } from './MenuUpdateWithoutItemsInput.schema';
import { MenuUncheckedUpdateWithoutItemsInputObjectSchema } from './MenuUncheckedUpdateWithoutItemsInput.schema';
import { MenuCreateWithoutItemsInputObjectSchema } from './MenuCreateWithoutItemsInput.schema';
import { MenuUncheckedCreateWithoutItemsInputObjectSchema } from './MenuUncheckedCreateWithoutItemsInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.MenuUpsertWithWhereUniqueWithoutItemsInput> = z
  .object({
    where: z.lazy(() => MenuWhereUniqueInputObjectSchema),
    update: z.union([
      z.lazy(() => MenuUpdateWithoutItemsInputObjectSchema),
      z.lazy(() => MenuUncheckedUpdateWithoutItemsInputObjectSchema),
    ]),
    create: z.union([
      z.lazy(() => MenuCreateWithoutItemsInputObjectSchema),
      z.lazy(() => MenuUncheckedCreateWithoutItemsInputObjectSchema),
    ]),
  })
  .strict();

export const MenuUpsertWithWhereUniqueWithoutItemsInputObjectSchema = Schema;
