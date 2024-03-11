import { z } from 'zod';

export const LocationScalarFieldEnumSchema = z.enum([
  'id',
  'description',
  'city',
  'postCode',
  'state',
  'street',
  'lat',
  'lng',
  'lastModified',
]);
