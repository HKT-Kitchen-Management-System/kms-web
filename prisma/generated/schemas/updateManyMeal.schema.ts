import { z } from 'zod';
import { MealUpdateManyMutationInputObjectSchema } from './objects/MealUpdateManyMutationInput.schema';
import { MealWhereInputObjectSchema } from './objects/MealWhereInput.schema';

export const MealUpdateManySchema = z.object({
  data: MealUpdateManyMutationInputObjectSchema,
  where: MealWhereInputObjectSchema.optional(),
});
