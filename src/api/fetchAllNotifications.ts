import { ErrorLevelType } from "../constants/generic";
import { httpGet } from "../services/http";
import type {
  FetchNotificationsType,
  NotificationsApiResponse,
} from "../types";

const fetchAllNotifications = (
  token: string,
  inAppRecipientId: string,
  params?: FetchNotificationsType
): Promise<NotificationsApiResponse | null> => {
  const path = `api/v2/in-app/recipients/${inAppRecipientId}/notifications`;

  const resp: Promise<NotificationsApiResponse> = httpGet({
    path,
    token,
    errorLevel: ErrorLevelType.ERROR,
    queryParams: params,
  });

  return resp;
};

export default fetchAllNotifications;
