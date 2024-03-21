// Todo: Update API_DOMAIN before publishing the package.
export const API_DOMAIN = "https://api.stg.sirenapp.io/";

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
  INVALID_TOKEN: { code: "INVALID_TOKEN", message: "Invalid token" },
  INVALID_RECIPIENT_ID: {
    code: "INVALID_RECIPIENT_ID",
    message: "Invalid recipient id",
  },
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
