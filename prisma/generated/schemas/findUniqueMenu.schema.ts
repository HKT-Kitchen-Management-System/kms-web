import { z } from 'zod';
import { MenuWhereUniqueInputObjectSchema } from './objects/MenuWhereUniqueInput.schema';

export const MenuFindUniqueSchema = z.object({
  where: MenuWhereUniqueInputObjectSchema,
});
