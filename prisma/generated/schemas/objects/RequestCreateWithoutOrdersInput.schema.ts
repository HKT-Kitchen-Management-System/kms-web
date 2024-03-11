import { z } from 'zod';
import { StatusSchema } from '../enums/Status.schema';
import { RequestTypeSchema } from '../enums/RequestType.schema';
import { ShiftCreateNestedManyWithoutRequestInputObjectSchema } from './ShiftCreateNestedManyWithoutRequestInput.schema';
import { MenuCreateNestedManyWithoutRequestInputObjectSchema } from './MenuCreateNestedManyWithoutRequestInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.RequestCreateWithoutOrdersInput> = z
  .object({
    lastModified: z.coerce.date().optional(),
    status: z.lazy(() => StatusSchema),
    type: z.lazy(() => RequestTypeSchema),
    shifts: z
      .lazy(() => ShiftCreateNestedManyWithoutRequestInputObjectSchema)
      .optional(),
    menus: z
      .lazy(() => MenuCreateNestedManyWithoutRequestInputObjectSchema)
      .optional(),
  })
  .strict();

export const RequestCreateWithoutOrdersInputObjectSchema = Schema;
