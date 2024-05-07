import * as http from "../../src/services/http";
import deleteNotificationById from "../../src/api/deleteNotificationById";
import { ApiOperationType, ErrorLevelType } from "../../src/constants/generic";

describe("deleteNotificationById", () => {
  const token = "12345";
  const inAppRecipientId = "12345";
  const inAppNotificationId = "notification-id";

  it("should call httpDelete with the correct parameters and return the response", async () => {
    jest
      .spyOn(http, "httpDelete")
      .mockResolvedValueOnce({ data: "SUCCESS", error: null });

    const response = await deleteNotificationById(
      token,
      inAppRecipientId,
      inAppNotificationId
    );

    expect(http.httpDelete).toHaveBeenCalledWith({
      path: `api/v2/in-app/recipients/${inAppRecipientId}/notifications/${inAppNotificationId}`,
      token,
      errorLevel: ErrorLevelType.ERROR,
      operation: ApiOperationType.DELETE_BY_ID
    });
    expect(response).toEqual({ data: "SUCCESS", error: null });
  });

  it("should return an error if httpDelete returns an error object", async () => {
    const error = { Type: "ERROR", Message: "Api error", Code: "API_ERROR" };

    jest.spyOn(http, "httpDelete").mockResolvedValueOnce({
      data: null,
      error,
    });
    const response = await deleteNotificationById(
      token,
      inAppRecipientId,
      inAppNotificationId
    );

    expect(response).toEqual({ data: null, error });
  });
});
