import fetch from "./fetch";
import SirenError from "../error";
import {
  API_DOMAIN,
  ErrorLevelType,
  HttpMethodOptions,
  SirenErrorTypes,
} from "../constants/generic";
import { type HttpOptions, type ErrorLevel } from "../types";
import type { ErrorCallbackType, SirenErrorType } from "../types";
import { generateApiError } from "../utils";

export function http(
  options: HttpOptions,
  data?: Record<string, string | boolean | number>
): Promise<any> {
  const {
    headers = [],
    errorLevel = ErrorLevelType.WARN,
    method = HttpMethodOptions.GET,
    path,
    queryParams,
    token,
    onError,
    operation
  } = options;

  const request: RequestInit = {
    method,
    mode: "cors",
    cache: "default",
    credentials: "same-origin",
    headers: {
      Accept: "application/json, text/plain, */*",
      Authorization: `Bearer ${token}`,
      "Content-Type":
        method === HttpMethodOptions.POST || method === HttpMethodOptions.PATCH
          ? "application/json"
          : "text/plain",
      "Access-Control-Allow-Origin": "*",
      ...headers,
    },
    redirect: "follow",
    referrerPolicy: "no-referrer-when-downgrade",
    ...(data &&
      (method === HttpMethodOptions.POST ||
        method === HttpMethodOptions.PATCH) && {
      body: JSON.stringify(data),
    }),
  };

  const url = `${API_DOMAIN}${path}`;

  return fetch(url, request, queryParams)
    .then(async (response) => {
      const data = await response.json();

      if (response.ok) return { data: data.data, error: null, meta: data.meta ?? null };

      const { code, message } = generateApiError(operation);
      const error = handleFetchError(
        data?.error?.message || message,
        errorLevel,
        data?.error?.errorCode || code,
        onError
      );

      return { data: null, error };
    })
    .catch(() => {
      const { code, message } = generateApiError(operation);
      const error = handleFetchError(
        options.errorMessage || message,
        errorLevel,
        code,
        onError
      );

      return { data: null, error };
    });
}

export function handleFetchError(
  message: string,
  level: ErrorLevel,
  code: string,
  onError?: ErrorCallbackType
): SirenErrorType | null {
  switch (level) {
    case ErrorLevelType.SILENT:
      return null;
    case ErrorLevelType.INFO:
    case ErrorLevelType.WARN: {
      console[level](message);

      return null;
    }
    case ErrorLevelType.ERROR: {
      const error = new SirenError(
        SirenErrorTypes.ERROR,
        message,
        code
      ).getError();

      if (onError) onError(error);

      return error;
    }
    default:
      return null;
  }
}

export function httpGet<T>(
  options: HttpOptions,
  data?: Record<string, string | boolean | number>
): Promise<T> {
  return http({ ...options, method: HttpMethodOptions.GET }, data);
}

export function httpPost<T>(
  options: HttpOptions,
  data?: Record<string, string | boolean | number>
): Promise<T> {
  return http({ ...options, method: HttpMethodOptions.POST }, data);
}

export function httpPatch<T>(
  options: HttpOptions,
  data?: Record<string, string | boolean | number>
): Promise<T> {
  return http({ ...options, method: HttpMethodOptions.PATCH }, data);
}

export function httpDelete<T>(
  options: HttpOptions,
  data?: Record<string, string | boolean | number>
): Promise<T> {
  return http({ ...options, method: HttpMethodOptions.DELETE }, data);
}
