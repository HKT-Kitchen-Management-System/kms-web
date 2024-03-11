import { z } from 'zod';
import { MenuUpdateInputObjectSchema } from './objects/MenuUpdateInput.schema';
import { MenuUncheckedUpdateInputObjectSchema } from './objects/MenuUncheckedUpdateInput.schema';
import { MenuWhereUniqueInputObjectSchema } from './objects/MenuWhereUniqueInput.schema';

export const MenuUpdateOneSchema = z.object({
  data: z.union([
    MenuUpdateInputObjectSchema,
    MenuUncheckedUpdateInputObjectSchema,
  ]),
  where: MenuWhereUniqueInputObjectSchema,
});
