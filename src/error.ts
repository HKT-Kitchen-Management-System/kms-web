/**
 * Base class for custom application errors.
 */
export class ErrorBase<T extends string> extends Error {
  /**
   * @description The name of the error.
   */
  name: T;

  /**
  * @description An optional user-friendly message to display to end users, defaults to a 'Failed to connect, please try again.'
   */
  userMessage?: string;

  /**
  * @description Developer-specific error message providing more details to help debug the error for developers and testers.
   */
  errorMessage: string;

  /**
   * @description The cause of the error, if available.
   */
  cause: any;

  /**
  * @description The location of the error, if available.
  */
  location?: string;

  /**
   * Constructs a new ErrorBase instance.
   * @description Params:
   * - name The name of the error.
   * - userMessage An optional user-friendly message to display to end users, defaults to a 'Failed to connect, please try again.'
   * - Developer-specific error message providing more details to help debug the error for developers and testers.
   * - cause The cause of the error, if available.
  * @description Error types:
  * - `AUTHENTICATION_ERROR`: Authentication error.
  * - `API_ERROR`: API error.
  * - `BUSINESS_LOGIC_ERROR`: Business logic error. 
  * - `UNKNOWN_ERROR`: Unknown error.  
  * - `PRISMA_ERROR`: Prisma error. 
  * - `PARAM_ERROR`: Use this error type when a function or method is called with invalid parameters.
  * - `NETWORK_ERROR`: Use this error type when a network error occurs.
  * - `USER_ERROR`: Use this error type when a user error occurs.
  * - `DATA_VALIDATION_ERROR`: Use this error type when data validation fails.
  *
  * @description Example usage:
  * ```typescript
  * throw new ApplicationError({
  *  name: 'AUTHENTICATION_ERROR',
  *  userMessage: 'Failed to authenticate, please try again',
  *  errorMessage: 'Failed to authenticate user',
  *  cause: error
  *  });
  * ```
   */
  constructor({ name, userMessage = 'Failed to connect, please try again', errorMessage, cause }: { name: T, userMessage?: string, errorMessage: string, cause?: any, location?: string }) {
    super();
    this.name = name;
    this.userMessage = userMessage;
    this.errorMessage = errorMessage;
    this.cause = cause;
    this.location
  }

  /**
     * Create an ApplicationError from a caught error.
     * If the caught error is an ApplicationError, it will return the caught error itself.
     * Otherwise, it will create a new ApplicationError of Unknown type with the caught error as the cause.
     * 
     * @param error The caught error.
     * @param location The location where the error occurred.
     * @returns An ApplicationError instance.
     */
  static fromError({ e, location }: { e: any, location?: string }): ApplicationError {
    if (e instanceof ApplicationError) {
      console.error(e);
      return e;
    } else {
      const error = new ApplicationError({
        name: 'UNKNOWN_ERROR',
        errorMessage: `Unknown error occurred: ${e.message}`,
        cause: e,
        location: location
      });
      console.error(error);
      return error;
    }
  }

  log(): void {
    console.error(this);
  }

}

/**
 * Types of application errors.
 */
type ErrorName =
  'AUTHENTICATION_ERROR'
  | 'API_ERROR'
  | 'UNKNOWN_ERROR'
  | 'PRISMA_ERROR'
  | 'PARAM_ERROR'
  | 'NETWORK_ERROR'
  | 'USER_ERROR'
  | 'DATA_VALIDATION_ERROR';

/**
 * Custom application error class.
 */
export default class ApplicationError extends ErrorBase<ErrorName> { }
