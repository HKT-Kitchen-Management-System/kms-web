import { z } from 'zod';
import { MealCreateManyInputObjectSchema } from './objects/MealCreateManyInput.schema';

export const MealCreateManySchema = z.object({
  data: z.union([
    MealCreateManyInputObjectSchema,
    z.array(MealCreateManyInputObjectSchema),
  ]),
  skipDuplicates: z.boolean().optional(),
});
