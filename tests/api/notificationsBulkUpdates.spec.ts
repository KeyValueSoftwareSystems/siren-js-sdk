import * as http from "../../src/services/http";
import notificationsBulkUpdates from "../../src/api/notificationsBulkUpdates";
import { ApiOperationType, BulkUpdateType, ErrorLevelType } from "../../src/constants/generic";

describe("notificationsBulkUpdates", () => {
  const token = "1234";
  const inAppRecipientId = "1234";
  const data = { data: "SUCCESS", error: null };
  const actionInfo = {
    until: "2024-02-24T05:47:38.519+00:00",
    operation: BulkUpdateType.MARK_AS_READ,
  };

  it("should call httpPost with the correct parameters and return the response", async () => {
    jest.spyOn(http, "httpPost").mockResolvedValueOnce({ data, error: null });

    const response = await notificationsBulkUpdates(
      token,
      inAppRecipientId,
      actionInfo
    );

    expect(http.httpPost).toHaveBeenCalledWith(
      {
        path: `api/v2/in-app/recipients/${inAppRecipientId}/notifications/bulk-update`,
        token,
        errorLevel: ErrorLevelType.ERROR,
        operation: ApiOperationType.BULK_READ
      },
      actionInfo
    );
    expect(response).toEqual({ data, error: null });
  });

  it("should return an error if httpPost returns an error object", async () => {
    const error = { Type: "ERROR", Message: "Api error", Code: "API_ERROR" };

    jest.spyOn(http, "httpPost").mockResolvedValueOnce({
      data: null,
      error,
    });
    const response = await notificationsBulkUpdates(
      token,
      inAppRecipientId,
      actionInfo
    );

    expect(http.httpPost).toHaveBeenCalledWith(
      {
        path: `api/v2/in-app/recipients/${inAppRecipientId}/notifications/bulk-update`,
        token,
        errorLevel: ErrorLevelType.ERROR,
        operation: ApiOperationType.BULK_READ
      },
      actionInfo
    );
    expect(response).toEqual({ data: null, error });
  });
});
