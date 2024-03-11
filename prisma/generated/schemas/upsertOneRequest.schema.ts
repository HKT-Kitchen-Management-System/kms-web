import { z } from 'zod';
import { RequestWhereUniqueInputObjectSchema } from './objects/RequestWhereUniqueInput.schema';
import { RequestCreateInputObjectSchema } from './objects/RequestCreateInput.schema';
import { RequestUncheckedCreateInputObjectSchema } from './objects/RequestUncheckedCreateInput.schema';
import { RequestUpdateInputObjectSchema } from './objects/RequestUpdateInput.schema';
import { RequestUncheckedUpdateInputObjectSchema } from './objects/RequestUncheckedUpdateInput.schema';

export const RequestUpsertSchema = z.object({
  where: RequestWhereUniqueInputObjectSchema,
  create: z.union([
    RequestCreateInputObjectSchema,
    RequestUncheckedCreateInputObjectSchema,
  ]),
  update: z.union([
    RequestUpdateInputObjectSchema,
    RequestUncheckedUpdateInputObjectSchema,
  ]),
});
