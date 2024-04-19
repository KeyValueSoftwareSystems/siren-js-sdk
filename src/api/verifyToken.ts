import { ApiOperationType, ErrorLevelType } from "../constants/generic";
import { httpGet } from "../services/http";
import type {
  ErrorCallbackType,
  VerifyTokenResponse,
} from "../types";

const verifyToken = (
  token: string,
  inAppRecipientId: string,
  onError: ErrorCallbackType
): Promise<VerifyTokenResponse> => {
  const path = `api/v2/in-app/recipients/${inAppRecipientId}/verify-token`;

  const resp: Promise<VerifyTokenResponse> = httpGet({
    path,
    token,
    errorLevel: ErrorLevelType.ERROR,
    onError,
    operation: ApiOperationType.VERIFY_TOKEN,
  });

  return resp;
};

export default verifyToken;
