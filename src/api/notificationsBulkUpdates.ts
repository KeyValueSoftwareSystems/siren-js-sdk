import { ErrorLevelType } from "../constants/generic";
import { httpPost } from "../services/http";
import type { ActionResponse, SirenErrorType } from "../types";

const notificationsBulkUpdates = (
  token: string,
  inAppRecipientId: string,
  data: Record<string, string | boolean | number>
): Promise<ActionResponse | SirenErrorType> => {
  const path = `api/v2/in-app/recipients/${inAppRecipientId}/notifications/bulk-update`;

  const resp: Promise<ActionResponse | SirenErrorType> = httpPost(
    {
      path,
      token,
      errorLevel: ErrorLevelType.ERROR,
    },
    data
  );

  return resp;
};

export default notificationsBulkUpdates;
