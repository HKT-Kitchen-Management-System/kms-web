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
  return (!isInputValid || !firstSubmit)
}