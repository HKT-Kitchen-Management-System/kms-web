import { z } from 'zod';
import { RequestWhereUniqueInputObjectSchema } from './objects/RequestWhereUniqueInput.schema';

export const RequestDeleteOneSchema = z.object({
  where: RequestWhereUniqueInputObjectSchema,
});
