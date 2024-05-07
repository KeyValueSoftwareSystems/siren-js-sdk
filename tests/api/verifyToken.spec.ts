import * as http from "../../src/services/http";
import verifyToken from "../../src/api/verifyToken";
import { ApiOperationType, ErrorLevelType } from "../../src/constants/generic";

describe("verifyToken", () => {
  const token = "1234";
  const inAppRecipientId = "1234";
  const onError = () => {};

  it("should call httpGet with the correct parameters and return the response", async () => {
    const data = { status: "SUCCESS" };

    jest.spyOn(http, "httpGet").mockResolvedValueOnce({ data, error: null });

    const response = await verifyToken(token, inAppRecipientId, onError);

    expect(http.httpGet).toHaveBeenCalledWith({
      path: `api/v2/in-app/recipients/${inAppRecipientId}/verify-token`,
      token,
      errorLevel: ErrorLevelType.ERROR,
      onError,
      operation: ApiOperationType.VERIFY_TOKEN
    });
    expect(response).toEqual({ data, error: null });
  });

  it("should return an error if httpGet returns an error object", async () => {
    const error = {
      Type: "ERROR",
      Message: "Token verification failed",
      Code: "AUTHENTICATION_FAILED",
    };

    jest.spyOn(http, "httpGet").mockResolvedValueOnce({
      data: null,
      error,
    });
    const response = await verifyToken(token, inAppRecipientId, onError);

    expect(http.httpGet).toHaveBeenCalledWith({
      path: `api/v2/in-app/recipients/${inAppRecipientId}/verify-token`,
      token,
      errorLevel: ErrorLevelType.ERROR,
      onError,
      operation: ApiOperationType.VERIFY_TOKEN
    });
    expect(response).toEqual({ data: null, error });
  });
});
