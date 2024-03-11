import { z } from 'zod';
import { RequestWhereUniqueInputObjectSchema } from './objects/RequestWhereUniqueInput.schema';

export const RequestFindUniqueSchema = z.object({
  where: RequestWhereUniqueInputObjectSchema,
});
