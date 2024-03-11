import { z } from 'zod';
import { MenuScalarWhereInputObjectSchema } from './MenuScalarWhereInput.schema';
import { MenuUpdateManyMutationInputObjectSchema } from './MenuUpdateManyMutationInput.schema';
import { MenuUncheckedUpdateManyWithoutMenuOptionsInputObjectSchema } from './MenuUncheckedUpdateManyWithoutMenuOptionsInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.MenuUpdateManyWithWhereWithoutOrdersProposedInInput> =
  z
    .object({
      where: z.lazy(() => MenuScalarWhereInputObjectSchema),
      data: z.union([
        z.lazy(() => MenuUpdateManyMutationInputObjectSchema),
        z.lazy(
          () => MenuUncheckedUpdateManyWithoutMenuOptionsInputObjectSchema,
        ),
      ]),
    })
    .strict();

export const MenuUpdateManyWithWhereWithoutOrdersProposedInInputObjectSchema =
  Schema;
