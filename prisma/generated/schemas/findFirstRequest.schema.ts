import { z } from 'zod';
import { RequestOrderByWithRelationInputObjectSchema } from './objects/RequestOrderByWithRelationInput.schema';
import { RequestWhereInputObjectSchema } from './objects/RequestWhereInput.schema';
import { RequestWhereUniqueInputObjectSchema } from './objects/RequestWhereUniqueInput.schema';
import { RequestScalarFieldEnumSchema } from './enums/RequestScalarFieldEnum.schema';

export const RequestFindFirstSchema = z.object({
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
  distinct: z.array(RequestScalarFieldEnumSchema).optional(),
});
