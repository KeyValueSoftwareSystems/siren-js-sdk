import { ApiOperationType, ErrorLevelType } from "../constants/generic";
import { httpPatch } from "../services/http";
import type { NotificationDataResponse } from "../types";

const markAsReadById = (
  token: string,
  inAppRecipientId: string,
  inAppNotificationId: string
): Promise<NotificationDataResponse> => {
  const path = `api/v2/in-app/recipients/${inAppRecipientId}/notifications/${inAppNotificationId}`;

  const resp: Promise<NotificationDataResponse> = httpPatch(
    {
      path,
      token,
      errorLevel: ErrorLevelType.ERROR,
      operation: ApiOperationType.READ_BY_ID,
    },
    {
      isRead: true,
      isDelivered: false,
    },
  );

  return resp;
};

export default markAsReadById;
