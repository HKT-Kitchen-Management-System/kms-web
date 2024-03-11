import { z } from 'zod';
import { ShiftUpdateManyMutationInputObjectSchema } from './objects/ShiftUpdateManyMutationInput.schema';
import { ShiftWhereInputObjectSchema } from './objects/ShiftWhereInput.schema';

export const ShiftUpdateManySchema = z.object({
  data: ShiftUpdateManyMutationInputObjectSchema,
  where: ShiftWhereInputObjectSchema.optional(),
});
