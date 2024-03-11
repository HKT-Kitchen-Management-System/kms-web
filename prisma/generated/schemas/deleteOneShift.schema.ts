import { z } from 'zod';
import { ShiftWhereUniqueInputObjectSchema } from './objects/ShiftWhereUniqueInput.schema';

export const ShiftDeleteOneSchema = z.object({
  where: ShiftWhereUniqueInputObjectSchema,
});
