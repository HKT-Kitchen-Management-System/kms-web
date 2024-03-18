import { z } from 'zod';
import { StatusSchema } from '../enums/Status.schema';
import { RequestTypeSchema } from '../enums/RequestType.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.RequestCreateManyOrderInput> = z
  .object({
    id: z.number().optional(),
    lastModified: z.coerce.date().optional(),
    status: z.lazy(() => StatusSchema),
    type: z.lazy(() => RequestTypeSchema),
  })
  .strict();

export const RequestCreateManyOrderInputObjectSchema = Schema;
