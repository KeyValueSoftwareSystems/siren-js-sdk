import { ApiOperationType, ErrorLevelType } from "../constants/generic";
import { httpDelete } from "../services/http";
import type { ActionResponse } from "../types";

const deleteNotificationById = (
  token: string,
  inAppRecipientId: string,
  inAppNotificationId: string
): Promise<ActionResponse> => {
  const path = `api/v2/in-app/recipients/${inAppRecipientId}/notifications/${inAppNotificationId}`;

  const resp: Promise<ActionResponse> = httpDelete({
    path,
    token,
    errorLevel: ErrorLevelType.ERROR,
    operation: ApiOperationType.DELETE_BY_ID,
  });

  return resp;
};

export default deleteNotificationById;
