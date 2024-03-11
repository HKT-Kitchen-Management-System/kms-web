import { z } from 'zod';
import { RequestUpdateManyMutationInputObjectSchema } from './objects/RequestUpdateManyMutationInput.schema';
import { RequestWhereInputObjectSchema } from './objects/RequestWhereInput.schema';

export const RequestUpdateManySchema = z.object({
  data: RequestUpdateManyMutationInputObjectSchema,
  where: RequestWhereInputObjectSchema.optional(),
});
