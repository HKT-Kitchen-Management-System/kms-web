import { z } from 'zod';
import { RequestScalarWhereInputObjectSchema } from './RequestScalarWhereInput.schema';
import { RequestUpdateManyMutationInputObjectSchema } from './RequestUpdateManyMutationInput.schema';
import { RequestUncheckedUpdateManyWithoutRequestsInputObjectSchema } from './RequestUncheckedUpdateManyWithoutRequestsInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.RequestUpdateManyWithWhereWithoutOrderInput> = z
  .object({
    where: z.lazy(() => RequestScalarWhereInputObjectSchema),
    data: z.union([
      z.lazy(() => RequestUpdateManyMutationInputObjectSchema),
      z.lazy(() => RequestUncheckedUpdateManyWithoutRequestsInputObjectSchema),
    ]),
  })
  .strict();

export const RequestUpdateManyWithWhereWithoutOrderInputObjectSchema = Schema;
