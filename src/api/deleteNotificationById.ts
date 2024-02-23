import { ErrorLevelType } from "../constants/generic";
import { httpDelete } from "../services/http";
import type { ActionResponse, SirenErrorType } from "../types";

const deleteNotificationById = (
  token: string,
  inAppRecipientId: string,
  inAppNotificationId: string
): Promise<ActionResponse | SirenErrorType> => {
  const path = `api/v2/in-app/recipients/${inAppRecipientId}/notifications/${inAppNotificationId}`;

  const resp: Promise<ActionResponse | SirenErrorType> = httpDelete({
    path,
    token,
    errorLevel: ErrorLevelType.ERROR,
  });

  return resp;
};

export default deleteNotificationById;
