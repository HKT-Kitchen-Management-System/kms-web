import { z } from 'zod';
import { ShiftWhereInputObjectSchema } from './objects/ShiftWhereInput.schema';
import { ShiftOrderByWithAggregationInputObjectSchema } from './objects/ShiftOrderByWithAggregationInput.schema';
import { ShiftScalarWhereWithAggregatesInputObjectSchema } from './objects/ShiftScalarWhereWithAggregatesInput.schema';
import { ShiftScalarFieldEnumSchema } from './enums/ShiftScalarFieldEnum.schema';

export const ShiftGroupBySchema = z.object({
  where: ShiftWhereInputObjectSchema.optional(),
  orderBy: z
    .union([
      ShiftOrderByWithAggregationInputObjectSchema,
      ShiftOrderByWithAggregationInputObjectSchema.array(),
    ])
    .optional(),
  having: ShiftScalarWhereWithAggregatesInputObjectSchema.optional(),
  take: z.number().optional(),
  skip: z.number().optional(),
  by: z.array(ShiftScalarFieldEnumSchema),
});
