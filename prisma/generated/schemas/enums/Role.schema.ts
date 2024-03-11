import { z } from 'zod';

export const RoleSchema = z.enum([
  'ADMINISTRATOR',
  'MANAGER',
  'MEMBER',
  'GUEST',
]);
