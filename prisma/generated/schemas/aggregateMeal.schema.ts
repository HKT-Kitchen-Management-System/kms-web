import { z } from 'zod';
import { MealOrderByWithRelationInputObjectSchema } from './objects/MealOrderByWithRelationInput.schema';
import { MealWhereInputObjectSchema } from './objects/MealWhereInput.schema';
import { MealWhereUniqueInputObjectSchema } from './objects/MealWhereUniqueInput.schema';
import { MealCountAggregateInputObjectSchema } from './objects/MealCountAggregateInput.schema';
import { MealMinAggregateInputObjectSchema } from './objects/MealMinAggregateInput.schema';
import { MealMaxAggregateInputObjectSchema } from './objects/MealMaxAggregateInput.schema';
import { MealAvgAggregateInputObjectSchema } from './objects/MealAvgAggregateInput.schema';
import { MealSumAggregateInputObjectSchema } from './objects/MealSumAggregateInput.schema';

export const MealAggregateSchema = z.object({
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
  _count: z
    .union([z.literal(true), MealCountAggregateInputObjectSchema])
    .optional(),
  _min: MealMinAggregateInputObjectSchema.optional(),
  _max: MealMaxAggregateInputObjectSchema.optional(),
  _avg: MealAvgAggregateInputObjectSchema.optional(),
  _sum: MealSumAggregateInputObjectSchema.optional(),
});
