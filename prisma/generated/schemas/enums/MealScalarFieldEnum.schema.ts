import { z } from 'zod';

export const MealScalarFieldEnumSchema = z.enum([
  'id',
  'description',
  'name',
  'quantity',
  'lastModified',
  'picture',
]);
