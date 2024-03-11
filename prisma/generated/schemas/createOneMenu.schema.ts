import { z } from 'zod';
import { MenuCreateInputObjectSchema } from './objects/MenuCreateInput.schema';
import { MenuUncheckedCreateInputObjectSchema } from './objects/MenuUncheckedCreateInput.schema';

export const MenuCreateOneSchema = z.object({
  data: z.union([
    MenuCreateInputObjectSchema,
    MenuUncheckedCreateInputObjectSchema,
  ]),
});
