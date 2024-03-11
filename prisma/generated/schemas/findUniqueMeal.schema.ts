import { z } from 'zod';
import { MealWhereUniqueInputObjectSchema } from './objects/MealWhereUniqueInput.schema';

export const MealFindUniqueSchema = z.object({
  where: MealWhereUniqueInputObjectSchema,
});
