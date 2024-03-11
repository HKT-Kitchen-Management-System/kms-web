import { z } from 'zod';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.MenuWhereUniqueInput> = z
  .object({
    id: z.number().optional(),
  })
  .strict();

export const MenuWhereUniqueInputObjectSchema = Schema;
