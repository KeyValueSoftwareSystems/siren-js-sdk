import { ErrorMap, SirenErrorTypes } from "../src/constants/generic";
import * as utils from "../src/utils";

// jest.mock('../src/utils');
describe("Utility Functions", () => {
  describe("sanitizeSession", () => {
    const token = "123455";
    const recipientID = "12333";
    const onError = () => {};

    test("should throw error if onError is not a function", () => {
      const session = utils.sanitizeSession(token, recipientID, null as any);

      expect(session.data).toBeNull();
      expect(session.error).toEqual(ErrorMap.INVALID_ERROR_FUNCTION.message);
      expect(session.code).toEqual(ErrorMap.INVALID_ERROR_FUNCTION.code);
    });

    test("should throw error if token is not a string", () => {
      const mockEmitSirenError = jest.spyOn(utils, "emitSirenError");
      const result = utils.sanitizeSession(null as any, recipientID, onError);

      expect(mockEmitSirenError).toHaveBeenCalledWith(
        SirenErrorTypes.CONFIG_ERROR,
        ErrorMap.INVALID_TOKEN.message,
        ErrorMap.INVALID_TOKEN.code
      );
      expect(result).toEqual({
        data: null,
        error: ErrorMap.INVALID_TOKEN.message,
        code: ErrorMap.INVALID_TOKEN.code,
      });
    });
    test("should throw error if recipientId is not a string", () => {
      const mockEmitSirenError = jest.spyOn(utils, "emitSirenError");
      const result = utils.sanitizeSession(token, null as any, onError);

      expect(mockEmitSirenError).toHaveBeenCalledWith(
        SirenErrorTypes.CONFIG_ERROR,
        ErrorMap.INVALID_RECIPIENT_ID.message,
        ErrorMap.INVALID_RECIPIENT_ID.code
      );
      expect(result).toEqual({
        data: null,
        error: ErrorMap.INVALID_RECIPIENT_ID.message,
        code: ErrorMap.INVALID_RECIPIENT_ID.code,
      });
    });
    test("should retrun a data object with token, recipientId, onError if input is valid", () => {
      const result = utils.sanitizeSession(token, recipientID, onError);

      expect(result).toEqual({
        data: {
          token,
          recipientId: recipientID,
          onError,
        },
        error: null,
        code: null,
      });
    });
  });

  describe("emitSirenError", () => {
    test("should return a SirenErrorType object with correct properties", () => {
      const type = "ERROR";
      const message = "Invalid input provided";
      const code = "INVALID_INPUT";

      const error = utils.emitSirenError(type, message, code);

      expect(error).toEqual({ Type: type, Message: message, Code: code });
    });
  });

  describe("getStartDate", () => {
    test("should return an ISO string after adding 1 millisecond to the given date", () => {
      const date = utils.getStartDate("2011-10-05T14:48:00.000Z");

      expect(date).toEqual("2011-10-05T14:48:00.001Z");
    });
  });
});
