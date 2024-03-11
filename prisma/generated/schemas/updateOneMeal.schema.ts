import { z } from 'zod';
import { MealUpdateInputObjectSchema } from './objects/MealUpdateInput.schema';
import { MealUncheckedUpdateInputObjectSchema } from './objects/MealUncheckedUpdateInput.schema';
import { MealWhereUniqueInputObjectSchema } from './objects/MealWhereUniqueInput.schema';

export const MealUpdateOneSchema = z.object({
  data: z.union([
    MealUpdateInputObjectSchema,
    MealUncheckedUpdateInputObjectSchema,
  ]),
  where: MealWhereUniqueInputObjectSchema,
});
