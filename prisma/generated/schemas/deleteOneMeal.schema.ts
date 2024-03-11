import { z } from 'zod';
import { MealWhereUniqueInputObjectSchema } from './objects/MealWhereUniqueInput.schema';

export const MealDeleteOneSchema = z.object({
  where: MealWhereUniqueInputObjectSchema,
});
