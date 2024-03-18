import { z } from 'zod';

export const RequestScalarFieldEnumSchema = z.enum([
  'id',
  'lastModified',
  'status',
  'orderId',
  'type',
]);
