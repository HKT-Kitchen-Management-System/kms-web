import { z } from 'zod';

export const EventTypeSchema = z.enum(['ORDER', 'SHIFT']);
