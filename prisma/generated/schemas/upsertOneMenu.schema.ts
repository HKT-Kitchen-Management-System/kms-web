import { z } from 'zod';
import { MenuWhereUniqueInputObjectSchema } from './objects/MenuWhereUniqueInput.schema';
import { MenuCreateInputObjectSchema } from './objects/MenuCreateInput.schema';
import { MenuUncheckedCreateInputObjectSchema } from './objects/MenuUncheckedCreateInput.schema';
import { MenuUpdateInputObjectSchema } from './objects/MenuUpdateInput.schema';
import { MenuUncheckedUpdateInputObjectSchema } from './objects/MenuUncheckedUpdateInput.schema';

export const MenuUpsertSchema = z.object({
  where: MenuWhereUniqueInputObjectSchema,
  create: z.union([
    MenuCreateInputObjectSchema,
    MenuUncheckedCreateInputObjectSchema,
  ]),
  update: z.union([
    MenuUpdateInputObjectSchema,
    MenuUncheckedUpdateInputObjectSchema,
  ]),
});
