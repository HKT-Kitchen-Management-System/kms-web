export function isEmtpyStr(str: string) {
  return str === '' || str === null || str === undefined;
}
export function isRequiredFieldValid(isInputValid: boolean, firstSubmit: boolean, inputString: string): boolean {
  return (isInputValid || (firstSubmit && inputString === ''))
}