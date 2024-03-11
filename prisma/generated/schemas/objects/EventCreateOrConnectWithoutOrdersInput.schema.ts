import { z } from 'zod';
import { EventWhereUniqueInputObjectSchema } from './EventWhereUniqueInput.schema';
import { EventCreateWithoutOrdersInputObjectSchema } from './EventCreateWithoutOrdersInput.schema';
import { EventUncheckedCreateWithoutOrdersInputObjectSchema } from './EventUncheckedCreateWithoutOrdersInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.EventCreateOrConnectWithoutOrdersInput> = z
  .object({
    where: z.lazy(() => EventWhereUniqueInputObjectSchema),
    create: z.union([
      z.lazy(() => EventCreateWithoutOrdersInputObjectSchema),
      z.lazy(() => EventUncheckedCreateWithoutOrdersInputObjectSchema),
    ]),
  })
  .strict();

export const EventCreateOrConnectWithoutOrdersInputObjectSchema = Schema;
