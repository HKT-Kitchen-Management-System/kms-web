import { z } from 'zod';
import { MealWhereInputObjectSchema } from './objects/MealWhereInput.schema';

export const MealDeleteManySchema = z.object({
  where: MealWhereInputObjectSchema.optional(),
});
