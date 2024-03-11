import { z } from 'zod';
import { MealWhereInputObjectSchema } from './objects/MealWhereInput.schema';
import { MealOrderByWithAggregationInputObjectSchema } from './objects/MealOrderByWithAggregationInput.schema';
import { MealScalarWhereWithAggregatesInputObjectSchema } from './objects/MealScalarWhereWithAggregatesInput.schema';
import { MealScalarFieldEnumSchema } from './enums/MealScalarFieldEnum.schema';

export const MealGroupBySchema = z.object({
  where: MealWhereInputObjectSchema.optional(),
  orderBy: z
    .union([
      MealOrderByWithAggregationInputObjectSchema,
      MealOrderByWithAggregationInputObjectSchema.array(),
    ])
    .optional(),
  having: MealScalarWhereWithAggregatesInputObjectSchema.optional(),
  take: z.number().optional(),
  skip: z.number().optional(),
  by: z.array(MealScalarFieldEnumSchema),
});
