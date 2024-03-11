import { z } from 'zod';
import { MenuWhereUniqueInputObjectSchema } from './objects/MenuWhereUniqueInput.schema';

export const MenuDeleteOneSchema = z.object({
  where: MenuWhereUniqueInputObjectSchema,
});
