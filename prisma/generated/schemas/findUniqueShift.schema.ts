import { z } from 'zod';
import { ShiftWhereUniqueInputObjectSchema } from './objects/ShiftWhereUniqueInput.schema';

export const ShiftFindUniqueSchema = z.object({
  where: ShiftWhereUniqueInputObjectSchema,
});
