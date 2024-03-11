import { z } from 'zod';
import { ShiftOrderByWithRelationInputObjectSchema } from './objects/ShiftOrderByWithRelationInput.schema';
import { ShiftWhereInputObjectSchema } from './objects/ShiftWhereInput.schema';
import { ShiftWhereUniqueInputObjectSchema } from './objects/ShiftWhereUniqueInput.schema';
import { ShiftScalarFieldEnumSchema } from './enums/ShiftScalarFieldEnum.schema';

export const ShiftFindFirstSchema = z.object({
  orderBy: z
    .union([
      ShiftOrderByWithRelationInputObjectSchema,
      ShiftOrderByWithRelationInputObjectSchema.array(),
    ])
    .optional(),
  where: ShiftWhereInputObjectSchema.optional(),
  cursor: ShiftWhereUniqueInputObjectSchema.optional(),
  take: z.number().optional(),
  skip: z.number().optional(),
  distinct: z.array(ShiftScalarFieldEnumSchema).optional(),
});
