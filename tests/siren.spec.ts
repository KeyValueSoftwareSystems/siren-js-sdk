import { Siren } from "../src/Siren";
import * as Apis from "../src/api";
import { BulkUpdateType } from "../src/constants/generic";

describe("Siren Class", () => {
  const constructorProps = {
    token: "123455",
    recipientId: "12333",
    onError: () => {},
  };
  const ApiError = {
    Type: "ERROR",
    Message: "Api failed",
    Code: "API_FAILED",
  };
  const MissingParameterError = {
    Type: "ERROR",
    Message: "Missing required parameter",
    Code: "MISSING_REQUIRED_PARAMETER",
  };

  beforeAll(()=>{
    const myPrivateFunc = jest.spyOn(Siren.prototype as any, 'authorizeUserAction');

    myPrivateFunc.mockImplementation(() => true);
  })

  describe("verifyToken", () => {
    let mockApi: jest.SpyInstance;

    const sirenInstance: Siren = new Siren(constructorProps);

    afterEach(() => {
      mockApi.mockReset(); // Reset mock between tests
    });

    it("should call api with correct arguments and return success", async () => {
      mockApi = jest
        .spyOn(Apis, "verifyToken")
        .mockImplementation(() =>
          Promise.resolve({ data: { status: "SUCCESS" }, error: null })
        );
      const res = await sirenInstance.verifyToken();

      expect(res).toEqual({ data: { status: "SUCCESS" }, error: null });
      expect(mockApi).toHaveBeenCalledTimes(1);
      expect(mockApi).toHaveBeenCalledWith(
        constructorProps.token,
        constructorProps.recipientId,
        constructorProps.onError
      );
    });
    it("should call api with incorrect arguments and return error", async () => {
      mockApi = jest.spyOn(Apis, "verifyToken").mockImplementation(() =>
        Promise.resolve({
          data: null,
          error: ApiError,
        })
      );
      const res = await sirenInstance.verifyToken();

      expect(mockApi).toHaveBeenCalledTimes(1);
      expect(mockApi).toHaveBeenCalledWith(
        constructorProps.token,
        constructorProps.recipientId,
        constructorProps.onError
      );
      expect(res).toEqual({
        data: null,
        error: ApiError,
      });
    });
  });
  describe("fetchUnviewedNotificationsCount", () => {
    const ApiResponse = {
      id: "1",
      createdAt: "2011-10-05T14:48:00.000Z",
      updatedAt: "2011-10-05T14:48:00.000Z",
      deletedAt: null,
      createdBy: "1234",
      updatedBy: "1234",
      deletedBy: null,
      projectEnvironmentId: "1234",
      referenceId: "1234",
      providerIntegrationId: "1234",
      lastOpenedAt: "2011-10-05T14:48:00.000Z",
      totalUnviewed: 2,
    };
    let mockApi: jest.SpyInstance;

    const sirenInstance: Siren = new Siren(constructorProps);

    afterEach(() => {
      mockApi.mockReset();
    });

    it("should call api with correct arguments and return success", async () => {
      mockApi = jest
        .spyOn(Apis, "fetchUnviewedNotificationsCount")
        .mockImplementation(() =>
          Promise.resolve({ data: ApiResponse, error: null })
        );

      const res = await sirenInstance.fetchUnviewedNotificationsCount();

      expect(mockApi).toHaveBeenCalledTimes(1);
      expect(res).toEqual({
        data: { unviewedCount: ApiResponse.totalUnviewed },
        error: null,
      });
    });
    it("should call api with incorrect arguments and return error", async () => {
      mockApi = jest
        .spyOn(Apis, "fetchUnviewedNotificationsCount")
        .mockImplementation(() =>
          Promise.resolve({
            data: null,
            error: ApiError,
          })
        );
      const res = await sirenInstance.fetchUnviewedNotificationsCount();

      expect(mockApi).toHaveBeenCalledTimes(1);
      expect(res).toEqual({
        data: null,
        error: ApiError,
      });
    });
  });

  describe("fetchAllNotifications", () => {
    const Notifications = [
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
    let mockApi: jest.SpyInstance;
    const sirenInstance: Siren = new Siren(constructorProps);

    afterEach(() => {
      mockApi.mockReset();
    });

    it("should call api with correct arguments and return success", async () => {
      mockApi = jest
        .spyOn(Apis, "fetchAllNotifications")
        .mockImplementation(() =>
          Promise.resolve({ data: Notifications, error: null })
        );
      const res = await sirenInstance.fetchAllNotifications({
        page: 0,
        size: 10,
      });

      expect(mockApi).toHaveBeenCalledTimes(1);
      expect(res).toEqual({
        data: Notifications,
        error: null,
      });
    });
    it("should call api with incorrect arguments and return error", async () => {
      mockApi = jest
        .spyOn(Apis, "fetchAllNotifications")
        .mockImplementation(() =>
          Promise.resolve({
            data: null,
            error: ApiError,
          })
        );
      const res = await sirenInstance.fetchAllNotifications({
        page: 0,
        size: 10,
      });

      expect(mockApi).toHaveBeenCalledWith(
        constructorProps.token,
        constructorProps.recipientId,
        { page: 0, size: 10 }
      );
      expect(res).toEqual({
        data: null,
        error: ApiError,
      });
    });
  });
  describe("stopRealTimeNotificationFetch", () => {
    afterEach(() => {
      jest.spyOn(window, "clearInterval").mockRestore();
    });

    test("should clear the interval when called", () => {
      jest.spyOn(window, "clearInterval");
      const sirenInstance: Siren = new Siren(constructorProps);

      sirenInstance.stopRealTimeNotificationFetch();
      expect(window.clearInterval).toHaveBeenCalledTimes(1);
      expect(window.clearInterval).toHaveBeenCalled();
    });
  });
  describe("stopRealTimeUnviewedCountFetch", () => {
    afterEach(() => {
      jest.spyOn(window, "clearInterval").mockRestore();
    });

    test("should clear the interval when called", () => {
      jest.spyOn(window, "clearInterval");
      const sirenInstance: Siren = new Siren(constructorProps);

      sirenInstance.stopRealTimeUnviewedCountFetch();
      expect(window.clearInterval).toHaveBeenCalledTimes(1);
      expect(window.clearInterval).toHaveBeenCalled();
    });
  });

  describe("markNotificationAsReadById", () => {
    const Response = {
      id: "1",
      createdAt: "2024-02-24T05:47:38.519+00:00",
      updatedAt: "2024-02-24T05:47:38.519+00:00",
      deletedAt: null,
      createdBy: "0a6f719d-1de1-4383-ada4-fdcf725bacb9",
      updatedBy: "0a6f719d-1de1-4383-ada4-fdcf725bacb9",
      deletedBy: null,
      projectEnvironmentId: "d3cb08e5-70e5-403d-8919-d9b779019ad4",
      message: {
        channel: "IN_APP",
        header: "NEW POST",
        subHeader: "Test,Someone tagged you in a post",
        body: "hey Sutty10\n\"Get ready for our new 'app test challenge' challenge starting on November 27. Join us to move towards better health!\"",
        actionUrl:
          "https://cdn5.vectorstock.com/i/1000x1000/92/89/hipster-avatar-image-vector-19639289.jpg",
        avatar: {
          imageUrl:
            "https://cdn5.vectorstock.com/i/1000x1000/92/89/hipster-avatar-image-vector-19639289.jpg",
          actionUrl: null,
        },
        additionalData: "",
      },
      inAppRecipient: {
        id: "6018ebd1-683c-4397-a903-5ce9ea94bcd7",
        createdAt: "2024-02-05T05:43:35.533+00:00",
        updatedAt: "2024-02-23T13:08:55.252+00:00",
        deletedAt: null,
        createdBy: "0a6f719d-1de1-4383-ada4-fdcf725bacb9",
        updatedBy: "0a6f719d-1de1-4383-ada4-fdcf725bacb9",
        deletedBy: null,
        projectEnvironmentId: "d3cb08e5-70e5-403d-8919-d9b779019ad4",
        referenceId: "ae0ee4af-f21c-4d3f-abfc-7e42dc0642c0",
        providerIntegrationId: "f46e8256-4b81-4bc6-91c8-b3cf5b980e0b",
        lastOpenedAt: "2024-02-23T13:08:55.186Z",
      },
      isRead: true,
      isDelivered: false,
      requestId: "9bb75694-af0a-4a8f-92a4-21d7e7a64ade",
    };
    let mockApi: jest.SpyInstance;
    const sirenInstance: Siren = new Siren(constructorProps);

    afterEach(() => {
      mockApi.mockReset();
    });

    it("should call api with correct arguments and return success", async () => {
      mockApi = jest
        .spyOn(Apis, "markAsReadById")
        .mockImplementation(() =>
          Promise.resolve({ data: Response, error: null })
        );
      const res = await sirenInstance.markNotificationAsReadById("1");

      expect(mockApi).toHaveBeenCalledTimes(1);
      expect(mockApi).toHaveBeenCalledWith(
        constructorProps.token,
        constructorProps.recipientId,
        "1"
      );
      expect(res).toEqual({
        data: Response,
        error: null,
      });
    });
    it("should call api with incorrect arguments and return error", async () => {
      mockApi = jest.spyOn(Apis, "markAsReadById").mockImplementation(() =>
        Promise.resolve({
          data: null,
          error: ApiError,
        })
      );
      const res = await sirenInstance.markNotificationAsReadById("1");

      expect(mockApi).toHaveBeenCalledWith(
        constructorProps.token,
        constructorProps.recipientId,
        "1"
      );
      expect(res).toEqual({
        data: null,
        error: ApiError,
      });
    });
    it("should call throw error with invalid id", async () => {
      const res = await sirenInstance.markNotificationAsReadById(null as any);

      expect(res).toEqual({
        data: null,
        error: MissingParameterError,
      });
    });
  });

  describe("markNotificationsAsReadByDate", () => {
    const Response = { status: "SUCCESS" };
    let mockApi: jest.SpyInstance;
    const sirenInstance: Siren = new Siren(constructorProps);

    afterEach(() => {
      mockApi.mockReset();
    });

    it("should call api with correct arguments and return success", async () => {
      mockApi = jest
        .spyOn(Apis, "notificationsBulkUpdates")
        .mockImplementation(() =>
          Promise.resolve({ data: Response, error: null })
        );
      const res = await sirenInstance.markNotificationsAsReadByDate(
        "2024-02-24T05:47:38.519+00:00"
      );

      expect(mockApi).toHaveBeenCalledTimes(1);
      expect(mockApi).toHaveBeenCalledWith(
        constructorProps.token,
        constructorProps.recipientId,
        {
          until: "2024-02-24T05:47:38.519+00:00",
          operation: BulkUpdateType.MARK_AS_READ,
        }
      );
      expect(res).toEqual({
        data: Response,
        error: null,
      });
    });
    it("should call api with incorrect arguments and return error", async () => {
      mockApi = jest
        .spyOn(Apis, "notificationsBulkUpdates")
        .mockImplementation(() =>
          Promise.resolve({
            data: null,
            error: ApiError,
          })
        );
      const res = await sirenInstance.markNotificationsAsReadByDate(
        "2024-02-24T05:47:38.519+00:00"
      );

      expect(mockApi).toHaveBeenCalledWith(
        constructorProps.token,
        constructorProps.recipientId,
        {
          until: "2024-02-24T05:47:38.519+00:00",
          operation: BulkUpdateType.MARK_AS_READ,
        }
      );
      expect(res).toEqual({
        data: null,
        error: ApiError,
      });
    });
    it("should call throw error with invalid date", async () => {
      const res = await sirenInstance.markNotificationsAsReadByDate(
        null as any
      );

      expect(res).toEqual({
        data: null,
        error: MissingParameterError,
      });
    });
  });

  describe("deleteNotificationById", () => {
    const Response = { status: "SUCCESS" };
    let mockApi: jest.SpyInstance;
    const sirenInstance: Siren = new Siren(constructorProps);

    afterEach(() => {
      mockApi.mockReset();
    });

    it("should call api with correct arguments and return success", async () => {
      mockApi = jest
        .spyOn(Apis, "deleteNotificationById")
        .mockImplementation(() =>
          Promise.resolve({ data: Response, error: null })
        );
      const res = await sirenInstance.deleteNotificationById("1");

      expect(mockApi).toHaveBeenCalledTimes(1);
      expect(mockApi).toHaveBeenCalledWith(
        constructorProps.token,
        constructorProps.recipientId,
        "1"
      );
      expect(res).toEqual({
        data: Response,
        error: null,
      });
    });
    it("should call api with incorrect arguments and return error", async () => {
      mockApi = jest
        .spyOn(Apis, "deleteNotificationById")
        .mockImplementation(() =>
          Promise.resolve({
            data: null,
            error: ApiError,
          })
        );
      const res = await sirenInstance.deleteNotificationById("1");

      expect(mockApi).toHaveBeenCalledWith(
        constructorProps.token,
        constructorProps.recipientId,
        "1"
      );
      expect(res).toEqual({
        data: null,
        error: ApiError,
      });
    });
    it("should call throw error with invalid id", async () => {
      const res = await sirenInstance.deleteNotificationById(null as any);

      expect(res).toEqual({
        data: null,
        error: MissingParameterError,
      });
    });
  });

  describe("deleteNotificationsByDate", () => {
    const Response = { status: "SUCCESS" };
    let mockApi: jest.SpyInstance;
    const sirenInstance: Siren = new Siren(constructorProps);

    afterEach(() => {
      mockApi.mockReset();
    });

    it("should call api with correct arguments and return success", async () => {
      mockApi = jest
        .spyOn(Apis, "notificationsBulkUpdates")
        .mockImplementation(() =>
          Promise.resolve({ data: Response, error: null })
        );
      const res = await sirenInstance.deleteNotificationsByDate(
        "2024-02-24T05:47:38.519+00:00"
      );

      expect(mockApi).toHaveBeenCalledTimes(1);
      expect(mockApi).toHaveBeenCalledWith(
        constructorProps.token,
        constructorProps.recipientId,
        {
          until: "2024-02-24T05:47:38.519+00:00",
          operation: BulkUpdateType.MARK_AS_DELETED,
        }
      );
      expect(res).toEqual({
        data: Response,
        error: null,
      });
    });
    it("should call api with incorrect arguments and return error", async () => {
      mockApi = jest
        .spyOn(Apis, "notificationsBulkUpdates")
        .mockImplementation(() =>
          Promise.resolve({
            data: null,
            error: ApiError,
          })
        );
      const res = await sirenInstance.deleteNotificationsByDate(
        "2024-02-24T05:47:38.519+00:00"
      );

      expect(mockApi).toHaveBeenCalledWith(
        constructorProps.token,
        constructorProps.recipientId,
        {
          until: "2024-02-24T05:47:38.519+00:00",
          operation: BulkUpdateType.MARK_AS_DELETED,
        }
      );
      expect(res).toEqual({
        data: null,
        error: ApiError,
      });
    });
    it("should call throw error with invalid date", async () => {
      const res = await sirenInstance.deleteNotificationsByDate(null as any);

      expect(res).toEqual({
        data: null,
        error: MissingParameterError,
      });
    });
  });

  describe("markNotificationsAsViewed", () => {
    const Response = {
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
    };
    let mockApi: jest.SpyInstance;
    const sirenInstance: Siren = new Siren(constructorProps);

    afterEach(() => {
      mockApi.mockReset();
    });

    it("should call api with correct arguments and return success", async () => {
      mockApi = jest
        .spyOn(Apis, "markNotificationsAsViewed")
        .mockImplementation(() =>
          Promise.resolve({ data: Response, error: null })
        );
      const res = await sirenInstance.markNotificationsAsViewed(
        "2024-02-24T05:47:38.519+00:00"
      );

      expect(mockApi).toHaveBeenCalledTimes(1);
      expect(mockApi).toHaveBeenCalledWith(
        constructorProps.token,
        constructorProps.recipientId,
        {
          lastOpenedAt: "2024-02-24T05:47:38.519+00:00",
        }
      );
      expect(res).toEqual({
        data: Response,
        error: null,
      });
    });
    it("should call api with incorrect arguments and return error", async () => {
      mockApi = jest
        .spyOn(Apis, "markNotificationsAsViewed")
        .mockImplementation(() =>
          Promise.resolve({
            data: null,
            error: ApiError,
          })
        );
      const res = await sirenInstance.markNotificationsAsViewed(
        "2024-02-24T05:47:38.519+00:00"
      );

      expect(mockApi).toHaveBeenCalledWith(
        constructorProps.token,
        constructorProps.recipientId,
        {
          lastOpenedAt: "2024-02-24T05:47:38.519+00:00",
        }
      );
      expect(res).toEqual({
        data: null,
        error: ApiError,
      });
    });
    it("should call throw error with invalid date", async () => {
      const res = await sirenInstance.markNotificationsAsViewed(null as any);

      expect(res).toEqual({
        data: null,
        error: MissingParameterError,
      });
    });
  });
});
