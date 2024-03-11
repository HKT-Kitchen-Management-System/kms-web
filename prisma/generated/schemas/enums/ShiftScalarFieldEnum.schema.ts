import { z } from 'zod';

export const ShiftScalarFieldEnumSchema = z.enum([
  'id',
  'maxResponseTime',
  'eventId',
  'mealArtistId',
  'requestId',
  'lastModified',
]);
