import * as http from "../../src/services/http";
import fetchAllNotifications from "../../src/api/fetchAllNotifications";
import { ApiOperationType, ErrorLevelType } from "../../src/constants/generic";

describe("fetchAllNotifications", () => {
  const token = "1234";
  const inAppRecipientId = "1234";
  const params = {
    page: 0,
    size: 10,
  };

  it("should call httpGet with the correct parameters and return the response", async () => {
    const data = [
      {
        id: "1",
        createdAt: "2024-02-24T05:47:38.519+00:00",
        message: {
          channel: "IN_APP",
          header: "NEW POST",
          subHeader: "Test,Someone tagged you in a post",
          body: "hey \n\"Get ready for our new 'app test challenge' challenge starting on November 27. Join us to move towards better health!\"",
          actionUrl:
            "https://cdn5.vectorstock.com/i/1000x1000/92/89/hipster-avatar-image-vector-19639289.jpg",
          avatar: {
            imageUrl:
              "https://cdn5.vectorstock.com/i/1000x1000/92/89/hipster-avatar-image-vector-19639289.jpg",
            actionUrl: null,
          },
          additionalData: "",
        },
        requestId: "9bb75694-af0a-4a8f-92a4-21d7e7a64ade",
        isRead: false,
      },
    ];

    jest
      .spyOn(http, "httpGet")
      .mockResolvedValueOnce({ data: data, error: null });

    const response = await fetchAllNotifications(
      token,
      inAppRecipientId,
      params
    );

    expect(http.httpGet).toHaveBeenCalledWith({
      path: `api/v2/in-app/recipients/${inAppRecipientId}/notifications`,
      token,
      errorLevel: ErrorLevelType.ERROR,
      queryParams: params,
      operation: ApiOperationType.FETCH_LIST
    });
    expect(response).toEqual({ data: data, error: null });
  });

  it("should return an error if httpGet returns an error object", async () => {
    const error = { Type: "ERROR", Message: "Api error", Code: "API_ERROR" };

    jest.spyOn(http, "httpGet").mockResolvedValueOnce({
      data: null,
      error,
    });
    const response = await fetchAllNotifications(
      token,
      inAppRecipientId,
      params
    );

    expect(response).toEqual({ data: null, error });
  });
});
