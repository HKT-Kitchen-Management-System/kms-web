import { z } from 'zod';
import { StateSchema } from '../enums/State.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.LocationCreateWithoutEventsInput> = z
  .object({
    description: z.string(),
    city: z.string(),
    postCode: z.number(),
    state: z.lazy(() => StateSchema),
    street: z.string(),
    lat: z.number(),
    lng: z.number(),
    lastModified: z.coerce.date().optional(),
  })
  .strict();

export const LocationCreateWithoutEventsInputObjectSchema = Schema;
