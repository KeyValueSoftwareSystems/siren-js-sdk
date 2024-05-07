import * as http from "../../src/services/http";
import fetchUnviewedNotificationsCount from "../../src/api/fetchUnviewedNotificationsCount";
import { ApiOperationType, ErrorLevelType } from "../../src/constants/generic";

describe("fetchUnviewedNotificationsCount", () => {
  const token = "1234";
  const inAppRecipientId = "1234";

  it("should call httpGet with the correct parameters and return the response", async () => {
    const data = {
      id: "6018ebd1-683c-4397-a903-5ce9ea94bcd7",
      createdAt: "2024-02-05T05:43:35.533+00:00",
      updatedAt: "2024-02-24T07:16:08.235+00:00",
      deletedAt: null,
      createdBy: "0a6f719d-1de1-4383-ada4-fdcf725bacb9",
      updatedBy: "0a6f719d-1de1-4383-ada4-fdcf725bacb9",
      deletedBy: null,
      projectEnvironmentId: "d3cb08e5-70e5-403d-8919-d9b779019ad4",
      referenceId: "ae0ee4af-f21c-4d3f-abfc-7e42dc0642c0",
      providerIntegrationId: "f46e8256-4b81-4bc6-91c8-b3cf5b980e0b",
      lastOpenedAt: "2024-02-24T05:47:32.482Z",
      totalUnviewed: 5,
    };

    jest.spyOn(http, "httpGet").mockResolvedValueOnce({ data, error: null });

    const response = await fetchUnviewedNotificationsCount(
      token,
      inAppRecipientId
    );

    expect(http.httpGet).toHaveBeenCalledWith({
      path: `api/v2/in-app/recipients/${inAppRecipientId}`,
      token,
      errorLevel: ErrorLevelType.ERROR,
      operation: ApiOperationType.FETCH_COUNT
    });
    expect(response).toEqual({ data, error: null });
  });

  it("should return an error if httpGet returns an error object", async () => {
    const error = { Type: "ERROR", Message: "Api error", Code: "API_ERROR" };

    jest.spyOn(http, "httpGet").mockResolvedValueOnce({
      data: null,
      error,
    });
    const response = await fetchUnviewedNotificationsCount(
      token,
      inAppRecipientId
    );

    expect(http.httpGet).toHaveBeenCalledWith({
      path: `api/v2/in-app/recipients/${inAppRecipientId}`,
      token,
      errorLevel: ErrorLevelType.ERROR,
      operation: ApiOperationType.FETCH_COUNT
    });
    expect(response).toEqual({ data: null, error });
  });
});
