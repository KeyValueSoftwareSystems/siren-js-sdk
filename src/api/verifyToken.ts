import { ErrorLevelType } from "../constants/generic";
import { httpGet } from "../services/http";
import type {
  ErrorCallbackType,
  SirenErrorType,
  VerifyTokenResponse,
} from "../types";

const verifyToken = (
  token: string,
  inAppRecipientId: string,
  onError: ErrorCallbackType
): Promise<VerifyTokenResponse | SirenErrorType> => {
  const path = `api/v2/in-app/recipients/${inAppRecipientId}/verify-token`;

  const resp: Promise<VerifyTokenResponse | SirenErrorType> = httpGet({
    path,
    token,
    errorLevel: ErrorLevelType.ERROR,
    onError,
  });

  return resp;
};

export default verifyToken;
