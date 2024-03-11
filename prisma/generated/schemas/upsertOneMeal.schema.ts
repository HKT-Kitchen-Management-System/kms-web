import { z } from 'zod';
import { MealWhereUniqueInputObjectSchema } from './objects/MealWhereUniqueInput.schema';
import { MealCreateInputObjectSchema } from './objects/MealCreateInput.schema';
import { MealUncheckedCreateInputObjectSchema } from './objects/MealUncheckedCreateInput.schema';
import { MealUpdateInputObjectSchema } from './objects/MealUpdateInput.schema';
import { MealUncheckedUpdateInputObjectSchema } from './objects/MealUncheckedUpdateInput.schema';

export const MealUpsertSchema = z.object({
  where: MealWhereUniqueInputObjectSchema,
  create: z.union([
    MealCreateInputObjectSchema,
    MealUncheckedCreateInputObjectSchema,
  ]),
  update: z.union([
    MealUpdateInputObjectSchema,
    MealUncheckedUpdateInputObjectSchema,
  ]),
});
