import { z } from 'zod';
import { ShiftUpdateInputObjectSchema } from './objects/ShiftUpdateInput.schema';
import { ShiftUncheckedUpdateInputObjectSchema } from './objects/ShiftUncheckedUpdateInput.schema';
import { ShiftWhereUniqueInputObjectSchema } from './objects/ShiftWhereUniqueInput.schema';

export const ShiftUpdateOneSchema = z.object({
  data: z.union([
    ShiftUpdateInputObjectSchema,
    ShiftUncheckedUpdateInputObjectSchema,
  ]),
  where: ShiftWhereUniqueInputObjectSchema,
});
