import { z } from 'zod';
import { MealOrderByWithRelationInputObjectSchema } from './objects/MealOrderByWithRelationInput.schema';
import { MealWhereInputObjectSchema } from './objects/MealWhereInput.schema';
import { MealWhereUniqueInputObjectSchema } from './objects/MealWhereUniqueInput.schema';
import { MealScalarFieldEnumSchema } from './enums/MealScalarFieldEnum.schema';

export const MealFindFirstSchema = z.object({
  orderBy: z
    .union([
      MealOrderByWithRelationInputObjectSchema,
      MealOrderByWithRelationInputObjectSchema.array(),
    ])
    .optional(),
  where: MealWhereInputObjectSchema.optional(),
  cursor: MealWhereUniqueInputObjectSchema.optional(),
  take: z.number().optional(),
  skip: z.number().optional(),
  distinct: z.array(MealScalarFieldEnumSchema).optional(),
});
