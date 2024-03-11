import { z } from 'zod';
import { MenuOrderByWithRelationInputObjectSchema } from './objects/MenuOrderByWithRelationInput.schema';
import { MenuWhereInputObjectSchema } from './objects/MenuWhereInput.schema';
import { MenuWhereUniqueInputObjectSchema } from './objects/MenuWhereUniqueInput.schema';
import { MenuScalarFieldEnumSchema } from './enums/MenuScalarFieldEnum.schema';

export const MenuFindFirstSchema = z.object({
  orderBy: z
    .union([
      MenuOrderByWithRelationInputObjectSchema,
      MenuOrderByWithRelationInputObjectSchema.array(),
    ])
    .optional(),
  where: MenuWhereInputObjectSchema.optional(),
  cursor: MenuWhereUniqueInputObjectSchema.optional(),
  take: z.number().optional(),
  skip: z.number().optional(),
  distinct: z.array(MenuScalarFieldEnumSchema).optional(),
});
