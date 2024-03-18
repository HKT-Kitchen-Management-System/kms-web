import { z } from 'zod';

export const ShiftScalarFieldEnumSchema = z.enum([
  'id',
  'maxResponseTime',
  'orderId',
  'eventId',
  'mealArtistId',
  'requestId',
  'lastModified',
]);
