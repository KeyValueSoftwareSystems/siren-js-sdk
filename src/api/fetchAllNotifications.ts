import { ApiOperationType, ErrorLevelType } from "../constants/generic";
import { httpGet } from "../services/http";
import type {
  FetchNotificationsParamsType,
  NotificationsApiResponse,
} from "../types";

const fetchAllNotifications = (
  token: string,
  inAppRecipientId: string,
  params?: FetchNotificationsParamsType
): Promise<NotificationsApiResponse> => {
  const path = `api/v2/in-app/recipients/${inAppRecipientId}/notifications`;

  const resp: Promise<NotificationsApiResponse> = httpGet({
    path,
    token,
    errorLevel: ErrorLevelType.ERROR,
    queryParams: params,
    operation: ApiOperationType.FETCH_LIST
  });

  return resp;
};

export default fetchAllNotifications;
