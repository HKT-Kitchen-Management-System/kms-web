import { z } from 'zod';

export const EventScalarFieldEnumSchema = z.enum([
  'id',
  'end',
  'locationId',
  'start',
  'orderId',
  'lastModified',
  'type',
]);
