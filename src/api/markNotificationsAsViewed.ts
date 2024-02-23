import { ErrorLevelType } from "../constants/generic";
import { httpPatch } from "../services/http";

const markNotificationsAsViewed = (
  token: string,
  inAppRecipientId: string,
  data: Record<string, string | boolean | number>
): Promise<any | null> => {
  const path = `api/v2/in-app/recipients/${inAppRecipientId}`;

  const resp = httpPatch(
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
