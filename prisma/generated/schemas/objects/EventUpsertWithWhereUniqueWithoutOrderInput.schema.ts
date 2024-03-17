import { z } from 'zod';
import { EventWhereUniqueInputObjectSchema } from './EventWhereUniqueInput.schema';
import { EventUpdateWithoutOrderInputObjectSchema } from './EventUpdateWithoutOrderInput.schema';
import { EventUncheckedUpdateWithoutOrderInputObjectSchema } from './EventUncheckedUpdateWithoutOrderInput.schema';
import { EventCreateWithoutOrderInputObjectSchema } from './EventCreateWithoutOrderInput.schema';
import { EventUncheckedCreateWithoutOrderInputObjectSchema } from './EventUncheckedCreateWithoutOrderInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.EventUpsertWithWhereUniqueWithoutOrderInput> = z
  .object({
    where: z.lazy(() => EventWhereUniqueInputObjectSchema),
    update: z.union([
      z.lazy(() => EventUpdateWithoutOrderInputObjectSchema),
      z.lazy(() => EventUncheckedUpdateWithoutOrderInputObjectSchema),
    ]),
    create: z.union([
      z.lazy(() => EventCreateWithoutOrderInputObjectSchema),
      z.lazy(() => EventUncheckedCreateWithoutOrderInputObjectSchema),
    ]),
  })
  .strict();

export const EventUpsertWithWhereUniqueWithoutOrderInputObjectSchema = Schema;
