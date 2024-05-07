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
    code: "MISSING_PARAMETER",
    message: "Missing required parameter",
  },
  UNAUTHORIZED_OPERATION: {
    code: "UNAUTHORIZED_OPERATION",
    message: "This operation require valid credentials",
  },
  INVALID_ERROR_FUNCTION: {
    code: "INVALID_ERROR_FUNCTION",
    message: "Invalid error function",
  },
  GENERIC_API_ERROR: {
    code: "API_ERROR",
    message: "Something went wrong",
  },
  AUTHENTICATION_PENDING: {
    code: "AUTHENTICATION_PENDING",
    message: "Authentication in progress",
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
  MARK_AS_VIEWED = "MARK_AS_VIEWED",
  VERIFY_TOKEN = "VERIFY_TOKEN",
}

export const API_ERROR_MAP = {
  [ApiOperationType.FETCH_LIST]: {
    code: "NOTIFICATION_FETCH_FAILED",
    message: "Failed to fetch notifications",
  },
  [ApiOperationType.FETCH_COUNT]: {
    code: "UNVIEWED_COUNT_FETCH_FAILED",
    message: "Failed to fetch unviewed notifications count",
  },
  [ApiOperationType.READ_BY_ID]: {
    code: "MARK_AS_READ_FAILED",
    message: "Failed to mark notification as read",
  },
  [ApiOperationType.DELETE_BY_ID]: {
    code: "DELETE_FAILED",
    message: "Failed to delete notification",
  },
  [ApiOperationType.MARK_AS_VIEWED]: {  
    code: "MARK_ALL_AS_VIEWED_FAILED",
    message: "Failed to mark notification as viewed",
  },
  [ApiOperationType.BULK_DELETE]: {
    code: "BULK_DELETE_FAILED",
    message: "Bulk deletion of notifications failed",
  },
  [ApiOperationType.BULK_READ]: {
    code: "MARK_ALL_AS_READ_FAILED",
    message: "Failed to mark all notifications as read",
  },
  [ApiOperationType.VERIFY_TOKEN]: {
    code: "AUTHENTICATION_FAILED",
    message: "Failed to authenticate given credentials",
  },
}

export enum EventType {
  NOTIFICATION = "NOTIFICATIONS",
  UNVIEWED_COUNT = "UNVIEWED_COUNT",
}