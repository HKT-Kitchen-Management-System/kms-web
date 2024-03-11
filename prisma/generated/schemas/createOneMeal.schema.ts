import { z } from 'zod';
import { MealCreateInputObjectSchema } from './objects/MealCreateInput.schema';
import { MealUncheckedCreateInputObjectSchema } from './objects/MealUncheckedCreateInput.schema';

export const MealCreateOneSchema = z.object({
  data: z.union([
    MealCreateInputObjectSchema,
    MealUncheckedCreateInputObjectSchema,
  ]),
});
