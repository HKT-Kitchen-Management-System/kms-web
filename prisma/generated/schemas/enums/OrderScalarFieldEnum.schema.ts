import { z } from 'zod';

export const OrderScalarFieldEnumSchema = z.enum([
  'id',
  'numberOfPeople',
  'selectedMenuId',
  'requestId',
  'customerId',
  'eventId',
  'lastModified',
  'status',
  'message',
  'dietaryRequirements',
]);
