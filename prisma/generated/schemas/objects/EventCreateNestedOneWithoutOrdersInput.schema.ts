import { z } from 'zod';
import { EventCreateWithoutOrdersInputObjectSchema } from './EventCreateWithoutOrdersInput.schema';
import { EventUncheckedCreateWithoutOrdersInputObjectSchema } from './EventUncheckedCreateWithoutOrdersInput.schema';
import { EventCreateOrConnectWithoutOrdersInputObjectSchema } from './EventCreateOrConnectWithoutOrdersInput.schema';
import { EventWhereUniqueInputObjectSchema } from './EventWhereUniqueInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.EventCreateNestedOneWithoutOrdersInput> = z
  .object({
    create: z
      .union([
        z.lazy(() => EventCreateWithoutOrdersInputObjectSchema),
        z.lazy(() => EventUncheckedCreateWithoutOrdersInputObjectSchema),
      ])
      .optional(),
    connectOrCreate: z
      .lazy(() => EventCreateOrConnectWithoutOrdersInputObjectSchema)
      .optional(),
    connect: z.lazy(() => EventWhereUniqueInputObjectSchema).optional(),
  })
  .strict();

export const EventCreateNestedOneWithoutOrdersInputObjectSchema = Schema;
