import * as http from "../../src/services/http";
import markNotificationsAsViewed from "../../src/api/markNotificationsAsViewed";
import { ApiOperationType, ErrorLevelType } from "../../src/constants/generic";

describe("markNotificationsAsViewed", () => {
  const token = "1234";
  const inAppRecipientId = "1234";
  const data = { data: "SUCCESS", error: null };

  it("should call httpPatch with the correct parameters and return the response", async () => {
    jest.spyOn(http, "httpPatch").mockResolvedValueOnce({ data, error: null });

    const response = await markNotificationsAsViewed(token, inAppRecipientId, {
      lastOpened: "2024-02-24T05:47:38.519+00:00",
    });

    expect(http.httpPatch).toHaveBeenCalledWith(
      {
        path: `api/v2/in-app/recipients/${inAppRecipientId}`,
        token,
        errorLevel: ErrorLevelType.ERROR,
        operation: ApiOperationType.MARK_AS_VIEWED
      },
      {
        lastOpened: "2024-02-24T05:47:38.519+00:00",
      }
    );
    expect(response).toEqual({ data, error: null });
  });

  it("should return an error if httpPatch returns an error object", async () => {
    const error = { Type: "ERROR", Message: "Api error", Code: "API_ERROR" };

    jest.spyOn(http, "httpPatch").mockResolvedValueOnce({
      data: null,
      error,
    });
    const response = await markNotificationsAsViewed(token, inAppRecipientId, {
      lastOpened: "2024-02-24T05:47:38.519+00:00",
    });

    expect(http.httpPatch).toHaveBeenCalledWith(
      {
        path: `api/v2/in-app/recipients/${inAppRecipientId}`,
        token,
        errorLevel: ErrorLevelType.ERROR,
        operation: ApiOperationType.MARK_AS_VIEWED
      },
      {
        lastOpened: "2024-02-24T05:47:38.519+00:00",
      }
    );
    expect(response).toEqual({ data: null, error });
  });
});
