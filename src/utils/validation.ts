import { Dayjs } from 'dayjs';
import { z } from 'zod';
export function isEmtpyStr(str: string) {
  return str === '' || str === null || str === undefined;
}
export function isRequiredFieldValid(isInputValid: boolean, firstSubmit: boolean, inputString: string): boolean {
  return (isInputValid || (firstSubmit && inputString === ''))
}

export function isNonCheckedFieldValid(isInputValid: boolean, firstSubmit: boolean): boolean {
  return (isInputValid || firstSubmit)
}
export function isRequiredSelectValid(isInputValid: boolean, firstSubmit: boolean) {
  return (isInputValid || firstSubmit)
}

export function validateClerkId(clerkId: any): boolean {
  const clerkIdSchema = z.string().startsWith('user_').refine(s => !s.includes(' '), 'Clerk Id Must Not Contain Spaces');
  return clerkIdSchema.safeParse(clerkId).success
}

export function validateImageUrl(url: any): boolean {
  if (url === null || url === undefined) {
    return false
  }
  const imageUrlSchema = z.string().url();
  return imageUrlSchema.safeParse(url).success
}

export function validateEmail(email: any): boolean {
  const emailSchema = z.string().email();
  return emailSchema.safeParse(email).success
}

export function validateQuantity(quantity: any): boolean {
  const quantitySchema = z.number().int().positive();
  return quantitySchema.safeParse(quantity).success
}

export function validateRequiredTextInput(text: any): boolean {
  const textSchema = z.string().nonempty().min(1).max(255);
  return textSchema.safeParse(text).success
}

export function validateOptionalTextInput(text: any): boolean {
  const textSchema = z.string().max(255);
  return textSchema.safeParse(text).success
}

export function validateDate(date: Dayjs): boolean {
  const dateSchema = z.date();
  return dateSchema.safeParse(date.toDate()).success
}
