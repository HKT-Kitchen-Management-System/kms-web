import { z } from 'zod';
import { LocationCreateWithoutEventsInputObjectSchema } from './LocationCreateWithoutEventsInput.schema';
import { LocationUncheckedCreateWithoutEventsInputObjectSchema } from './LocationUncheckedCreateWithoutEventsInput.schema';
import { LocationCreateOrConnectWithoutEventsInputObjectSchema } from './LocationCreateOrConnectWithoutEventsInput.schema';
import { LocationUpsertWithoutEventsInputObjectSchema } from './LocationUpsertWithoutEventsInput.schema';
import { LocationWhereUniqueInputObjectSchema } from './LocationWhereUniqueInput.schema';
import { LocationUpdateWithoutEventsInputObjectSchema } from './LocationUpdateWithoutEventsInput.schema';
import { LocationUncheckedUpdateWithoutEventsInputObjectSchema } from './LocationUncheckedUpdateWithoutEventsInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.LocationUpdateOneWithoutEventsNestedInput> = z
  .object({
    create: z
      .union([
        z.lazy(() => LocationCreateWithoutEventsInputObjectSchema),
        z.lazy(() => LocationUncheckedCreateWithoutEventsInputObjectSchema),
      ])
      .optional(),
    connectOrCreate: z
      .lazy(() => LocationCreateOrConnectWithoutEventsInputObjectSchema)
      .optional(),
    upsert: z
      .lazy(() => LocationUpsertWithoutEventsInputObjectSchema)
      .optional(),
    disconnect: z.boolean().optional(),
    delete: z.boolean().optional(),
    connect: z.lazy(() => LocationWhereUniqueInputObjectSchema).optional(),
    update: z
      .union([
        z.lazy(() => LocationUpdateWithoutEventsInputObjectSchema),
        z.lazy(() => LocationUncheckedUpdateWithoutEventsInputObjectSchema),
      ])
      .optional(),
  })
  .strict();

export const LocationUpdateOneWithoutEventsNestedInputObjectSchema = Schema;
