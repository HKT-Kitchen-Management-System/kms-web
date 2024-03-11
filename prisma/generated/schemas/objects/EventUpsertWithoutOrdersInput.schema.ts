import { z } from 'zod';
import { EventUpdateWithoutOrdersInputObjectSchema } from './EventUpdateWithoutOrdersInput.schema';
import { EventUncheckedUpdateWithoutOrdersInputObjectSchema } from './EventUncheckedUpdateWithoutOrdersInput.schema';
import { EventCreateWithoutOrdersInputObjectSchema } from './EventCreateWithoutOrdersInput.schema';
import { EventUncheckedCreateWithoutOrdersInputObjectSchema } from './EventUncheckedCreateWithoutOrdersInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.EventUpsertWithoutOrdersInput> = z
  .object({
    update: z.union([
      z.lazy(() => EventUpdateWithoutOrdersInputObjectSchema),
      z.lazy(() => EventUncheckedUpdateWithoutOrdersInputObjectSchema),
    ]),
    create: z.union([
      z.lazy(() => EventCreateWithoutOrdersInputObjectSchema),
      z.lazy(() => EventUncheckedCreateWithoutOrdersInputObjectSchema),
    ]),
  })
  .strict();

export const EventUpsertWithoutOrdersInputObjectSchema = Schema;
