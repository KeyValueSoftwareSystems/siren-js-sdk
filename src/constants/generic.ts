export const API_DOMAIN = process.env.API_DOMAIN;

export enum HttpMethodOptions {
  GET = "GET",
  POST = "POST",
  PATCH = "PATCH",
  DELETE = "DELETE",
}

export enum BulkUpdateType {
  MARK_AS_READ = "MARK_AS_READ",
  MARK_AS_DELETED = "MARK_AS_DELETED",
}

export enum ErrorLevelType {
  SILENT = "silent",
  INFO = "info",
  WARN = "warn",
  ERROR = "error",
  FATAL = "fatal",
}

export enum VerificationStatus {
  PENDING = "PENDING",
  SUCCESS = "SUCCESS",
  FAILED = "FAILED",
}

export const ErrorMap = {
  INVALID_CREDENTIALS: { code: "INVALID_CREDENTIALS", message: "Failed to authenticate given credentials" },
  MISSING_PARAMETER: {
    code: "MISSING_REQUIRED_PARAMETER",
    message: "Missing required parameter",
  },
  TOKEN_VERIFICATION_FAILED: {
    code: "TOKEN_VERIFICATION_FAILED",
    message: "This operation requires a valid token",
  },
  INVALID_ERROR_FUNCTION: {
    code: "INVALID_ERROR_FUNCTION",
    message: "Invalid error function",
  },
  GENERIC_API_ERROR: {
    code: "API_ERROR",
    message: "Api error",
  },
  TOKEN_VERIFICATION_PENDING: {
    code: "TOKEN_VERIFICATION_PENDING",
    message: "Token verification is pending",
  },
  INVALID_CALLBACK_FUNCTION: {
    code: "INVALID_CALLBACK_FUNCTION",
    message: "Invalid callback function",
  },
};

export enum SirenErrorTypes {
  /** Generic error. */
  ERROR = "ERROR",
  /** Configuration error. The method/parameters are incorrect or not supported. */
  CONFIG_ERROR = "CONFIG_ERROR",
  /** Network error. */
  NETWORK_ERROR = "NETWORK_ERROR",
}

export const DATA_FETCH_INTERVAL = 5000;

export enum  ApiOperationType {
  FETCH_COUNT = "FETCH_COUNT",
  FETCH_LIST = "FETCH_LIST",
  BULK_DELETE = "BULK_DELETE",
  BULK_READ = "BULK_READ",
  DELETE_BY_ID = "DELETE_BY_ID",
  READ_BY_ID = "READ_BY_ID",
}

export enum EventType {
  NOTIFICATION = "NOTIFICATION",
  UNVIEWED_COUNT = "UNVIEWED_COUNT",
}