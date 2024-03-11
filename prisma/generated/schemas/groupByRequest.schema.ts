import { z } from 'zod';
import { RequestWhereInputObjectSchema } from './objects/RequestWhereInput.schema';
import { RequestOrderByWithAggregationInputObjectSchema } from './objects/RequestOrderByWithAggregationInput.schema';
import { RequestScalarWhereWithAggregatesInputObjectSchema } from './objects/RequestScalarWhereWithAggregatesInput.schema';
import { RequestScalarFieldEnumSchema } from './enums/RequestScalarFieldEnum.schema';

export const RequestGroupBySchema = z.object({
  where: RequestWhereInputObjectSchema.optional(),
  orderBy: z
    .union([
      RequestOrderByWithAggregationInputObjectSchema,
      RequestOrderByWithAggregationInputObjectSchema.array(),
    ])
    .optional(),
  having: RequestScalarWhereWithAggregatesInputObjectSchema.optional(),
  take: z.number().optional(),
  skip: z.number().optional(),
  by: z.array(RequestScalarFieldEnumSchema),
});
