import { z } from 'zod';
import { EventWhereUniqueInputObjectSchema } from './EventWhereUniqueInput.schema';
import { EventUpdateWithoutOrderInputObjectSchema } from './EventUpdateWithoutOrderInput.schema';
import { EventUncheckedUpdateWithoutOrderInputObjectSchema } from './EventUncheckedUpdateWithoutOrderInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.EventUpdateWithWhereUniqueWithoutOrderInput> = z
  .object({
    where: z.lazy(() => EventWhereUniqueInputObjectSchema),
    data: z.union([
      z.lazy(() => EventUpdateWithoutOrderInputObjectSchema),
      z.lazy(() => EventUncheckedUpdateWithoutOrderInputObjectSchema),
    ]),
  })
  .strict();

export const EventUpdateWithWhereUniqueWithoutOrderInputObjectSchema = Schema;
