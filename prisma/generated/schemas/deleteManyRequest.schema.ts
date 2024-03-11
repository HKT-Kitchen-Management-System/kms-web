import { z } from 'zod';
import { RequestWhereInputObjectSchema } from './objects/RequestWhereInput.schema';

export const RequestDeleteManySchema = z.object({
  where: RequestWhereInputObjectSchema.optional(),
});
