import { z } from 'zod';

export const MenuScalarFieldEnumSchema = z.enum([
  'id',
  'description',
  'name',
  'lowPrice',
  'highPrice',
  'price',
  'requestId',
  'lastModified',
]);
