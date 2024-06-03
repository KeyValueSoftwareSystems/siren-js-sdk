import SirenError from './error';
import type { SirenErrorType, ActionCallbackType } from './types';

import type { ApiOperationType } from './constants/generic';
import { API_ERROR_MAP, ErrorMap, SirenErrorTypes } from './constants/generic';

/**
 * Validates and sanitizes session data, calling an error handler if any issues found.
 * @param {string} token - The session token to validate.
 * @param {string} recipientId - The recipient ID associated with the session.
 * @param {(response: SirenErrorType) => void} onError - A callback function to handle validation errors.
 *
 * @returns {object} An object containing either sanitized data or error information.
 *   - data:
 *      token: (string) The validated session token.
 *      recipientId: (string) The validated recipient ID.
 *      onError: (Function) The original `onError` function passed in.
 *   - error: (string | null) An error message if validation fails, otherwise null.
 *   - code: (string | null) An error code if validation fails, otherwise null.
 */
export function sanitizeSession(
  token: string,
  recipientId: string,
  onError: (response: SirenErrorType) => void,
  actionCallbacks?: ActionCallbackType
): {
  data: {
    token: string;
    recipientId: string;
    onError: (response: SirenErrorType) => void;
  } | null;
  error: string | null;
  code: string | null;
} {
  if (!onError || typeof onError !== 'function') {
    return {
      data: null,
      error: ErrorMap.INVALID_ERROR_FUNCTION.message,
      code: ErrorMap.INVALID_ERROR_FUNCTION.code
    };
  } else if (
    !token ||
    typeof token !== 'string' ||
    !recipientId ||
    typeof recipientId !== 'string'
  ) {
    emitSirenError(
      SirenErrorTypes.CONFIG_ERROR,
      ErrorMap.INVALID_CREDENTIALS.message,
      ErrorMap.INVALID_CREDENTIALS.code
    );

    return {
      data: null,
      error: ErrorMap.INVALID_CREDENTIALS.message,
      code: ErrorMap.INVALID_CREDENTIALS.code
    };
  } else if (
    (actionCallbacks?.onEventReceive && typeof actionCallbacks.onEventReceive !== 'function') ||
    (actionCallbacks?.onStatusChange && typeof actionCallbacks.onStatusChange !== 'function')
  ) {
    emitSirenError(
      SirenErrorTypes.CONFIG_ERROR,
      ErrorMap.INVALID_CALLBACK_FUNCTION.message,
      ErrorMap.INVALID_CALLBACK_FUNCTION.code
    );

    return {
      data: null,
      error: ErrorMap.INVALID_CALLBACK_FUNCTION.message,
      code: ErrorMap.INVALID_CALLBACK_FUNCTION.code
    };
  } else {
    return {
      data: {
        token,
        recipientId,
        onError
      },
      error: null,
      code: null
    };
  }
}

/**
 * Creates a SirenError object and calls an error handling callback.
 *
 * @param {keyof typeof SirenErrorTypes} type - The type of SirenError to create. Value can be 'ERROR' | 'CONFIG_ERROR' |'NETWORK_ERROR' .
 * @param {string} message - The error message to include in the SirenError object.
 * @param {number} code - The error code to include in the SirenError object.
 */
export const emitSirenError = (
  type: keyof typeof SirenErrorTypes,
  message: string,
  code: string
): SirenErrorType => {
  const error = new SirenError(type, message, code).getError();

  return error;
};

/**
 * Parses a date string and returns a new date after adding 1 millisecond
 * @param {string} date - The date string to parse.
 * @returns {string} An ISO date string representing the time one millisecond after the passed date.
 */
export const getStartDate = (date: string): string => {
  const currentDateTime = new Date(date);

  currentDateTime.setMilliseconds(currentDateTime.getMilliseconds() + 1);

  return currentDateTime.toISOString();
};

export const generateApiError = (
  operation?: ApiOperationType
): { code: string; message: string } => {
  return operation ? API_ERROR_MAP[operation] : ErrorMap.GENERIC_API_ERROR;
};
