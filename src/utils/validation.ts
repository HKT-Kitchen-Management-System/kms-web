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
  console.log('validateImageUrl', url)
  if (url === null || url === undefined) {
    return false
  }
  const imageUrlSchema = z.string().url();
  return imageUrlSchema.safeParse(url).success
}
