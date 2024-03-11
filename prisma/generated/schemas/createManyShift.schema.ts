import { z } from 'zod';
import { ShiftCreateManyInputObjectSchema } from './objects/ShiftCreateManyInput.schema';

export const ShiftCreateManySchema = z.object({
  data: z.union([
    ShiftCreateManyInputObjectSchema,
    z.array(ShiftCreateManyInputObjectSchema),
  ]),
  skipDuplicates: z.boolean().optional(),
});
