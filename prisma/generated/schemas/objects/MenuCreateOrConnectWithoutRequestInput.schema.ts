import { z } from 'zod';
import { MenuWhereUniqueInputObjectSchema } from './MenuWhereUniqueInput.schema';
import { MenuCreateWithoutRequestInputObjectSchema } from './MenuCreateWithoutRequestInput.schema';
import { MenuUncheckedCreateWithoutRequestInputObjectSchema } from './MenuUncheckedCreateWithoutRequestInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.MenuCreateOrConnectWithoutRequestInput> = z
  .object({
    where: z.lazy(() => MenuWhereUniqueInputObjectSchema),
    create: z.union([
      z.lazy(() => MenuCreateWithoutRequestInputObjectSchema),
      z.lazy(() => MenuUncheckedCreateWithoutRequestInputObjectSchema),
    ]),
  })
  .strict();

export const MenuCreateOrConnectWithoutRequestInputObjectSchema = Schema;
