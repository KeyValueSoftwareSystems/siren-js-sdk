import { ErrorLevelType } from "../constants/generic";
import { httpPatch } from "../services/http";
import type { NotificationDetails, SirenErrorType } from "../types";

const markAsReadById = (
  token: string,
  inAppRecipientId: string,
  inAppNotificationId: string
): Promise<NotificationDetails | SirenErrorType> => {
  const path = `api/v2/in-app/recipients/${inAppRecipientId}/notifications/${inAppNotificationId}`;

  const resp: Promise<NotificationDetails | SirenErrorType> = httpPatch(
    {
      path,
      token,
      errorLevel: ErrorLevelType.ERROR,
    },
    {
      isRead: true,
      isDelivered: false,
    }
  );

  return resp;
};

export default markAsReadById;
