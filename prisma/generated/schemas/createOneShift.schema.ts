import { z } from 'zod';
import { ShiftCreateInputObjectSchema } from './objects/ShiftCreateInput.schema';
import { ShiftUncheckedCreateInputObjectSchema } from './objects/ShiftUncheckedCreateInput.schema';

export const ShiftCreateOneSchema = z.object({
  data: z.union([
    ShiftCreateInputObjectSchema,
    ShiftUncheckedCreateInputObjectSchema,
  ]),
});
