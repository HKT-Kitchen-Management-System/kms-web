import { z } from 'zod';
import { ShiftOrderByWithRelationInputObjectSchema } from './objects/ShiftOrderByWithRelationInput.schema';
import { ShiftWhereInputObjectSchema } from './objects/ShiftWhereInput.schema';
import { ShiftWhereUniqueInputObjectSchema } from './objects/ShiftWhereUniqueInput.schema';
import { ShiftCountAggregateInputObjectSchema } from './objects/ShiftCountAggregateInput.schema';
import { ShiftMinAggregateInputObjectSchema } from './objects/ShiftMinAggregateInput.schema';
import { ShiftMaxAggregateInputObjectSchema } from './objects/ShiftMaxAggregateInput.schema';
import { ShiftAvgAggregateInputObjectSchema } from './objects/ShiftAvgAggregateInput.schema';
import { ShiftSumAggregateInputObjectSchema } from './objects/ShiftSumAggregateInput.schema';

export const ShiftAggregateSchema = z.object({
  orderBy: z
    .union([
      ShiftOrderByWithRelationInputObjectSchema,
      ShiftOrderByWithRelationInputObjectSchema.array(),
    ])
    .optional(),
  where: ShiftWhereInputObjectSchema.optional(),
  cursor: ShiftWhereUniqueInputObjectSchema.optional(),
  take: z.number().optional(),
  skip: z.number().optional(),
  _count: z
    .union([z.literal(true), ShiftCountAggregateInputObjectSchema])
    .optional(),
  _min: ShiftMinAggregateInputObjectSchema.optional(),
  _max: ShiftMaxAggregateInputObjectSchema.optional(),
  _avg: ShiftAvgAggregateInputObjectSchema.optional(),
  _sum: ShiftSumAggregateInputObjectSchema.optional(),
});
