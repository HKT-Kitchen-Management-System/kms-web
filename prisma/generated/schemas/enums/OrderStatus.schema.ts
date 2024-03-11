import { z } from 'zod';

export const OrderStatusSchema = z.enum([
  'NEW',
  'WAITING',
  'IN_PROGRESS',
  'COMPLETED',
  'TERMINATED',
]);
