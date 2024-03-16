import { z } from 'zod';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.UserMinAggregateInputType> = z
  .object({
    id: z.literal(true).optional(),
    clerkId: z.literal(true).optional(),
    firstName: z.literal(true).optional(),
    lastName: z.literal(true).optional(),
    email: z.literal(true).optional(),
    internationalPhone: z.literal(true).optional(),
    role: z.literal(true).optional(),
    lastModified: z.literal(true).optional(),
    picture: z.literal(true).optional(),
    specialty: z.literal(true).optional(),
    type: z.literal(true).optional(),
  })
  .strict();

export const UserMinAggregateInputObjectSchema = Schema;
