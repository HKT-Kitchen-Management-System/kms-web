import { z } from 'zod';

export const OrderScalarFieldEnumSchema = z.enum([
  'id',
  'numberOfPeople',
  'selectedMenuId',
  'customerId',
  'eventId',
  'lastModified',
  'status',
  'message',
  'dietaryRequirements',
]);
