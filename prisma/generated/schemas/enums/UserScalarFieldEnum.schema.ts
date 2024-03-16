import { z } from 'zod';

export const UserScalarFieldEnumSchema = z.enum([
  'id',
  'clerkId',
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
