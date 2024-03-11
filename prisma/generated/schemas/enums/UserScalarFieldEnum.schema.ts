import { z } from 'zod';

export const UserScalarFieldEnumSchema = z.enum([
  'id',
  'firstName',
  'lastName',
  'email',
  'internationalPhone',
  'role',
  'lastModified',
  'picture',
  'specialty',
  'type',
]);
