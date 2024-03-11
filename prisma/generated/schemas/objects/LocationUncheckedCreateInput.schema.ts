import { z } from 'zod';
import { StateSchema } from '../enums/State.schema';
import { EventUncheckedCreateNestedManyWithoutLocationInputObjectSchema } from './EventUncheckedCreateNestedManyWithoutLocationInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.LocationUncheckedCreateInput> = z
  .object({
    id: z.number().optional(),
    description: z.string(),
    city: z.string(),
    postCode: z.number(),
    state: z.lazy(() => StateSchema),
    street: z.string(),
    lat: z.number(),
    lng: z.number(),
    lastModified: z.coerce.date().optional(),
    events: z
      .lazy(
        () => EventUncheckedCreateNestedManyWithoutLocationInputObjectSchema,
      )
      .optional(),
  })
  .strict();

export const LocationUncheckedCreateInputObjectSchema = Schema;
