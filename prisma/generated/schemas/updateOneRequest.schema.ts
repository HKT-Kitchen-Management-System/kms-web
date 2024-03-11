import { z } from 'zod';
import { RequestUpdateInputObjectSchema } from './objects/RequestUpdateInput.schema';
import { RequestUncheckedUpdateInputObjectSchema } from './objects/RequestUncheckedUpdateInput.schema';
import { RequestWhereUniqueInputObjectSchema } from './objects/RequestWhereUniqueInput.schema';

export const RequestUpdateOneSchema = z.object({
  data: z.union([
    RequestUpdateInputObjectSchema,
    RequestUncheckedUpdateInputObjectSchema,
  ]),
  where: RequestWhereUniqueInputObjectSchema,
});
