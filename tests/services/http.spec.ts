import { http, handleFetchError, httpGet } from "../../src/services/http";
import {
  API_DOMAIN,
  ErrorLevelType,
  SirenErrorTypes,
} from "../../src/constants/generic";

const mockFetch = jest.fn();

jest.mock("../../src/services/fetch", () => mockFetch);

describe("http", () => {
  describe("http function", () => {
    beforeEach(() => {
      mockFetch.mockReset(); // Reset mock between tests
    });
    const request = {
      mode: "cors",
      cache: "default",
      credentials: "same-origin",
      headers: {
        Accept: "application/json, text/plain, */*",
        Authorization: `Bearer 123`,
        "Content-Type": "text/plain",
        "Access-Control-Allow-Origin": "*",
      },
      redirect: "follow",
      referrerPolicy: "no-referrer-when-downgrade",
    };

    it("should make a GET request", async () => {
      const mockResponse = { data: { ok: true } };

      mockFetch.mockResolvedValueOnce(JSON.stringify(mockResponse));

      await http({
        path: "api/data",
        method: "GET",
        token: "123",
      });

      expect(mockFetch).toHaveBeenCalledWith(
        `${API_DOMAIN}api/data`,
        {
          method: "GET",
          ...request,
        },
        undefined
      );
    });
    it("should make a POST request ", async () => {
      const mockResponse = { data: { ok: true } };

      mockFetch.mockResolvedValueOnce(JSON.stringify(mockResponse));
      await http({
        path: "api/data",
        method: "POST",
        token: "123",
      });
      expect(mockFetch).toHaveBeenCalledWith(
        `${API_DOMAIN}api/data`,
        {
          method: "POST",
          ...request,
          headers: { ...request.headers, "Content-Type": "application/json" },
        },
        undefined
      );
    });
    it("should make a PATCH request ", async () => {
      const mockResponse = { data: { ok: true } };

      mockFetch.mockResolvedValueOnce(JSON.stringify(mockResponse));
      await http({
        path: "api/data",
        method: "PATCH",
        token: "123",
      });
      expect(mockFetch).toHaveBeenCalledWith(
        `${API_DOMAIN}api/data`,
        {
          method: "PATCH",
          ...request,
          headers: { ...request.headers, "Content-Type": "application/json" },
        },
        undefined
      );
    });
    it("should make a DELETE request ", async () => {
      const mockResponse = { data: { ok: true } };

      mockFetch.mockResolvedValueOnce(JSON.stringify(mockResponse));
      await http({
        path: "api/data",
        method: "DELETE",
        token: "123",
      });
      expect(mockFetch).toHaveBeenCalledWith(
        `${API_DOMAIN}api/data`,
        {
          method: "DELETE",
          ...request,
        },
        undefined
      );
    });
  });
  describe("handleFetchError", () => {
    const message = "Invalid input provided";
    const code = "INVALID_INPUT";

    test("should return null if error level is SILENT", () => {
      const error = handleFetchError(
        message,
        ErrorLevelType.SILENT,
        code,
        () => {}
      );

      expect(error).toEqual(null);
    });
    test("should return null if error level is INFO", () => {
      const error = handleFetchError(
        message,
        ErrorLevelType.INFO,
        code,
        () => {}
      );

      expect(error).toEqual(null);
    });
    test("should return null if error level is WARN", () => {
      const error = handleFetchError(
        message,
        ErrorLevelType.WARN,
        code,
        () => {}
      );

      expect(error).toEqual(null);
    });
    test("should return error if error level is ERROR", () => {
      const onError = jest.fn();
      const error = handleFetchError(
        message,
        ErrorLevelType.ERROR,
        code,
        onError
      );

      expect(onError).toHaveBeenCalledWith(error);
      expect(error).toEqual({
        Type: SirenErrorTypes.ERROR,
        Message: message,
        Code: code,
      });
    });
    test("should return null for default case", () => {
      const error = handleFetchError(message, "" as any, code, () => {});

      expect(error).toEqual(null);
    });
  });
});
