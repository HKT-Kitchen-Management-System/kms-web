import { z } from 'zod';
import { RequestCreateManyInputObjectSchema } from './objects/RequestCreateManyInput.schema';

export const RequestCreateManySchema = z.object({
  data: z.union([
    RequestCreateManyInputObjectSchema,
    z.array(RequestCreateManyInputObjectSchema),
  ]),
  skipDuplicates: z.boolean().optional(),
});
