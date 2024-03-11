import { z } from 'zod';

export const UserTypeSchema = z.enum(['USER', 'SYSTEM', 'MEAL_ARTIST']);
