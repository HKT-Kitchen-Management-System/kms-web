import { z } from 'zod';
import { ShiftWhereUniqueInputObjectSchema } from './objects/ShiftWhereUniqueInput.schema';
import { ShiftCreateInputObjectSchema } from './objects/ShiftCreateInput.schema';
import { ShiftUncheckedCreateInputObjectSchema } from './objects/ShiftUncheckedCreateInput.schema';
import { ShiftUpdateInputObjectSchema } from './objects/ShiftUpdateInput.schema';
import { ShiftUncheckedUpdateInputObjectSchema } from './objects/ShiftUncheckedUpdateInput.schema';

export const ShiftUpsertSchema = z.object({
  where: ShiftWhereUniqueInputObjectSchema,
  create: z.union([
    ShiftCreateInputObjectSchema,
    ShiftUncheckedCreateInputObjectSchema,
  ]),
  update: z.union([
    ShiftUpdateInputObjectSchema,
    ShiftUncheckedUpdateInputObjectSchema,
  ]),
});
