import { z } from 'zod';
import { RequestOrderByWithRelationInputObjectSchema } from './objects/RequestOrderByWithRelationInput.schema';
import { RequestWhereInputObjectSchema } from './objects/RequestWhereInput.schema';
import { RequestWhereUniqueInputObjectSchema } from './objects/RequestWhereUniqueInput.schema';
import { RequestCountAggregateInputObjectSchema } from './objects/RequestCountAggregateInput.schema';
import { RequestMinAggregateInputObjectSchema } from './objects/RequestMinAggregateInput.schema';
import { RequestMaxAggregateInputObjectSchema } from './objects/RequestMaxAggregateInput.schema';
import { RequestAvgAggregateInputObjectSchema } from './objects/RequestAvgAggregateInput.schema';
import { RequestSumAggregateInputObjectSchema } from './objects/RequestSumAggregateInput.schema';

export const RequestAggregateSchema = z.object({
  orderBy: z
    .union([
      RequestOrderByWithRelationInputObjectSchema,
      RequestOrderByWithRelationInputObjectSchema.array(),
    ])
    .optional(),
  where: RequestWhereInputObjectSchema.optional(),
  cursor: RequestWhereUniqueInputObjectSchema.optional(),
  take: z.number().optional(),
  skip: z.number().optional(),
  _count: z
    .union([z.literal(true), RequestCountAggregateInputObjectSchema])
    .optional(),
  _min: RequestMinAggregateInputObjectSchema.optional(),
  _max: RequestMaxAggregateInputObjectSchema.optional(),
  _avg: RequestAvgAggregateInputObjectSchema.optional(),
  _sum: RequestSumAggregateInputObjectSchema.optional(),
});
