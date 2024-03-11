import { z } from 'zod';
import { RequestCreateInputObjectSchema } from './objects/RequestCreateInput.schema';
import { RequestUncheckedCreateInputObjectSchema } from './objects/RequestUncheckedCreateInput.schema';

export const RequestCreateOneSchema = z.object({
  data: z.union([
    RequestCreateInputObjectSchema,
    RequestUncheckedCreateInputObjectSchema,
  ]),
});
