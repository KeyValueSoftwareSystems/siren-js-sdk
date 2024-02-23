import { ErrorLevelType } from "../constants/generic";
import { httpPatch } from "../services/http";
import type { MarkAsViewedResponse } from "../types";

const markNotificationsAsViewed = (
  token: string,
  inAppRecipientId: string,
  data: Record<string, string | boolean | number>
): Promise<MarkAsViewedResponse> => {
  const path = `api/v2/in-app/recipients/${inAppRecipientId}`;

  const resp: Promise<MarkAsViewedResponse> = httpPatch(
    {
      path,
      token,
      errorLevel: ErrorLevelType.ERROR,
    },
    data
  );

  return resp;
};

export default markNotificationsAsViewed;
