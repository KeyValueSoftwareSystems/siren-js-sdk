import { ErrorLevelType } from "../constants/generic";
import { httpGet } from "../services/http";

const fetchUnviewedNotificationsCount = (
  token: string,
  inAppRecipientId: string
): Promise<any | null> => {
  const path = `api/v2/in-app/recipients/${inAppRecipientId}`;

  const resp = httpGet({
    path,
    token,
    errorLevel: ErrorLevelType.ERROR,
  });

  return resp;
};

export default fetchUnviewedNotificationsCount;
