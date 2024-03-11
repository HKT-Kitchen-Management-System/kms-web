import { z } from 'zod';

export const RequestTypeSchema = z.enum(['ORDER', 'SHIFT', 'MENU']);
