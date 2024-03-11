import { z } from 'zod';
import { StateSchema } from '../enums/State.schema';
import { EventCreateNestedManyWithoutLocationInputObjectSchema } from './EventCreateNestedManyWithoutLocationInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.LocationCreateInput> = z
  .object({
    description: z.string(),
    city: z.string(),
    postCode: z.number(),
    state: z.lazy(() => StateSchema),
    street: z.string(),
    lat: z.number(),
    lng: z.number(),
    lastModified: z.coerce.date().optional(),
    events: z
      .lazy(() => EventCreateNestedManyWithoutLocationInputObjectSchema)
      .optional(),
  })
  .strict();

export const LocationCreateInputObjectSchema = Schema;
