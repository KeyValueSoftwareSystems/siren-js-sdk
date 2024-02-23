import "promise-polyfill/src/polyfill";

export interface NotificationsApiResponse {
  data?: NotificationDataType[];
  error?: SirenErrorType;
}

export interface NotificationDataType {
  id: string;
  createdAt: string;
  message: {
    channel: string;
    header: string;
    subHeader: string;
    body: string;
    actionUrl: string;
    avatar: {
      imageUrl: string;
      actionUrl: string | null;
    };
    additionalData: string;
  };
  requestId: string;
  isRead: boolean;
}

export interface UnviewedCountApiResponse {
  data?: {
    id: string;
    createdAt: string;
    updatedAt: string;
    deletedAt: string | null;
    createdBy: string;
    updatedBy: string;
    deletedBy: string | null;
    projectEnvironmentId: string;
    referenceId: string;
    providerIntegrationId: string;
    lastOpenedAt: string;
    totalUnviewed: number;
  };
  error?: SirenErrorType;
}

export type SirenErrorType = {
  Type: string;
  Code: string;
  Message: string;
};

export type ErrorCallbackType = (response: SirenErrorType) => void;

declare global {
  interface Window {
    Siren: {
      // TODO: Add type here.
    };
  }
}

export type HttpOptions = {
  errorMessage?: string;
  headers?: any;
  method?: string;
  path: string;
  token: string;
  errorLevel?: ErrorLevel;
  queryParams?: FetchNotificationsType;
  onError?: ErrorCallbackType;
};

export type ErrorLevel = "silent" | "info" | "warn" | "error" | "fatal";

export type FetchNotificationsType = {
  page?: number;
  size?: number;
  start?: string;
  end?: string;
  isRead?: boolean;
};

export type InitConfigType = {
  token: string;
  recipientId: string;
  onError: ErrorCallbackType;
  actionCallbacks?: ActionCallbackType;
};

export type ActionCallbackType = {
  onNotificationReceived?: (response: NotificationsApiResponse) => void;
  onUnViewedCountReceived?: (response: UnviewedCountApiResponse) => void;
};

type Message = {
  channel: string;
  header: string;
  subHeader: string;
  body: string;
  actionUrl: string;
  avatar: {
    imageUrl: string;
    actionUrl: string | null;
  };
  additionalData: string;
};

type InAppRecipient = {
  id: string;
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
  createdBy: string;
  updatedBy: string;
  deletedBy: string | null;
  projectEnvironmentId: string;
  referenceId: string;
  providerIntegrationId: string;
  lastOpenedAt: string;
};

export type UnViewedCountResponse = {
  id: string;
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
  createdBy: string;
  updatedBy: string;
  deletedBy: string | null;
  projectEnvironmentId: string;
  referenceId: string;
  providerIntegrationId: string;
  lastOpenedAt: string;
  totalUnviewed: number;
};

export type VerifyTokenResponse = {
  data?: {
    status: string;
  };
};

export type ActionResponse = {
  data: {
    status: string;
  };
};

export type NotificationDetails = {
  id: string;
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
  createdBy: string;
  updatedBy: string;
  deletedBy: string | null;
  projectEnvironmentId: string;
  message: Message;
  inAppRecipient: InAppRecipient;
  isRead: boolean;
  isDelivered: boolean;
  requestId: string;
};

export type MarkAsViewedResponse = Omit<UnViewedCountResponse, "totalUnviewed">;
