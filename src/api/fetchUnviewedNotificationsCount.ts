import { ApiOperationType, ErrorLevelType } from "../constants/generic";
import { httpGet } from "../services/http";
import type { UnviewedCountApiResponse } from "../types";

const fetchUnviewedNotificationsCount = (
  token: string,
  inAppRecipientId: string
): Promise<UnviewedCountApiResponse> => {
  const path = `api/v2/in-app/recipients/${inAppRecipientId}`;

  const resp: Promise<UnviewedCountApiResponse> = httpGet({
    path,
    token,
    errorLevel: ErrorLevelType.ERROR,
    operation: ApiOperationType.FETCH_COUNT,
  });

  return resp;
};

export default fetchUnviewedNotificationsCount;
