import { z } from 'zod';
import { EventWhereUniqueInputObjectSchema } from './EventWhereUniqueInput.schema';
import { EventCreateWithoutOrderInputObjectSchema } from './EventCreateWithoutOrderInput.schema';
import { EventUncheckedCreateWithoutOrderInputObjectSchema } from './EventUncheckedCreateWithoutOrderInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.EventCreateOrConnectWithoutOrderInput> = z
  .object({
    where: z.lazy(() => EventWhereUniqueInputObjectSchema),
    create: z.union([
      z.lazy(() => EventCreateWithoutOrderInputObjectSchema),
      z.lazy(() => EventUncheckedCreateWithoutOrderInputObjectSchema),
    ]),
  })
  .strict();

export const EventCreateOrConnectWithoutOrderInputObjectSchema = Schema;
