import { z } from 'zod';

export const CustomerScalarFieldEnumSchema = z.enum([
  'id',
  'email',
  'name',
  'lastModified',
]);
