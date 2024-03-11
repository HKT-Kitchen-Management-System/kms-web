import { z } from 'zod';
import { OrderStatusSchema } from '../enums/OrderStatus.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.EnumOrderStatusFieldUpdateOperationsInput> = z
  .object({
    set: z.lazy(() => OrderStatusSchema).optional(),
  })
  .strict();

export const EnumOrderStatusFieldUpdateOperationsInputObjectSchema = Schema;
