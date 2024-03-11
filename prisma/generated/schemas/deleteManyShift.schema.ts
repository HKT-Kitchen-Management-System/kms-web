import { z } from 'zod';
import { ShiftWhereInputObjectSchema } from './objects/ShiftWhereInput.schema';

export const ShiftDeleteManySchema = z.object({
  where: ShiftWhereInputObjectSchema.optional(),
});
