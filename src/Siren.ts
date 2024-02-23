import SirenError from "./error";
import {
  verifyToken,
  fetchUnviewedNotificationsCount,
  fetchAllNotifications,
  markAsReadById,
  notificationsBulkUpdates,
  deleteNotificationById,
  markNotificationsAsViewed,
} from "./api";
import {
  BulkUpdateType,
  VerificationStatus,
  ErrorMap,
  SirenErrorTypes,
  DATA_FETCH_INTERVAL,
} from "./constants/generic";
import { getStartDate, sanitizeSession, emitSirenError } from "./utils";

import type {
  ErrorCallbackType,
  FetchNotificationsType,
  InitConfigType,
  ActionCallbackType,
  NotificationsApiResponse,
  VerifyTokenResponse,
  NotificationDataType,
  SirenErrorType,
  NotificationDetails,
  ActionResponse,
  MarkAsViewedResponse,
} from "./types";

export class Siren {
  private token: string;
  private recipientId: string;
  private onError: ErrorCallbackType;
  private notificationFetchIntervalId: number | undefined;
  private unViewedCountFetchIntervalId: number | undefined;
  private latestNotification: NotificationDataType | null = null;
  private actionCallbacks: ActionCallbackType | undefined;
  private tokenValidationStatus: VerificationStatus =
    VerificationStatus.PENDING;
  /**
   * Binds specific class methods to ensure the correct `this` context when called.
   * This is necessary for methods that are used asynchronously or passed as callbacks.
   * @private
   */
  private bindMethods() {
    this.verifyToken = this.verifyToken.bind(this);
    this.fetchUnviewedNotificationsCount =
      this.fetchUnviewedNotificationsCount.bind(this);
    this.fetchAllNotifications = this.fetchAllNotifications.bind(this);
    this.startRealTimeNotificationFetch =
      this.startRealTimeNotificationFetch.bind(this);
    this.startRealTimeUnviewedCountFetch =
      this.startRealTimeUnviewedCountFetch.bind(this);
    this.stopRealTimeNotificationFetch =
      this.stopRealTimeNotificationFetch.bind(this);
    this.stopRealTimeUnviewedCountFetch =
      this.stopRealTimeUnviewedCountFetch.bind(this);
    this.markNotificationAsReadById =
      this.markNotificationAsReadById.bind(this);
    this.markAllNotificationsAsRead =
      this.markAllNotificationsAsRead.bind(this);
    this.deleteNotificationById = this.deleteNotificationById.bind(this);
    this.clearAllNotifications = this.clearAllNotifications.bind(this);
    this.markNotificationsAsViewed = this.markNotificationsAsViewed.bind(this);
  }
  /**
   * Creates a new `Siren` instance with the provided configuration.
   *
   * @param {InitConfigType} config - Configuration options for the Siren instance.
   * @param {string} config.token - User's session token.
   * @param {string} config.recipientId - User's Siren recipient ID.
   * @param {(response: SirenErrorType) => void} config.onError - Callback for handling errors.
   * @param {ActionCallbackType} [config.actionCallbacks] - Callbacks for different notification actions.
   *
   * @throws {SirenError} If validation fails
   */
  constructor({
    token,
    recipientId,
    onError,
    actionCallbacks,
  }: InitConfigType) {
    const session = sanitizeSession(token, recipientId, onError);

    if (session.data === null)
      throw new SirenError(
        SirenErrorTypes.CONFIG_ERROR,
        session.error ?? "",
        session.code ?? ""
      );

    this.token = session.data?.token || "";
    this.recipientId = session.data?.recipientId || "";
    this.onError = session.data?.onError;
    this.actionCallbacks = actionCallbacks;

    if (session.data) this.verifyToken();
    this.bindMethods();
  }

  /**
   * Verifies the validity of the user's recipient and token.
   *
   * @returns {Promise<VerifyTokenResponse | SirenErrorType | null>}
   *   - `VerifyTokenResponse` object containing status as SUCCESS.
   *   - `SirenErrorType` object containing error details if an error occurs.
   *   - `null` if the API fails to return a valid response.
   */
  async verifyToken(): Promise<VerifyTokenResponse | SirenErrorType | null> {
    this.tokenValidationStatus = VerificationStatus.PENDING;
    const res = await verifyToken(this.token, this.recipientId, this.onError);

    if('data' in res) 
      this.tokenValidationStatus =
      res && res.data?.status === VerificationStatus.SUCCESS
        ? VerificationStatus.SUCCESS
        : VerificationStatus.FAILED; // api returns null in failed scenarios
    

    return res;
  }

  /**
   * Retrieves the number of unviewed notifications count for the user.
   *
   * @returns {Promise<{ unviewedCount: number } | SirenErrorType>}
   *   - An object containing the `unviewedCount` on success.
   *   - A `SirenErrorType` object containing error details if an error occurs.
   *
   */
  async fetchUnviewedNotificationsCount(): Promise<
    { unviewedCount: number } | SirenErrorType
    > {
    this.authorizeUserAction();
    const response = await fetchUnviewedNotificationsCount(
      this.token,
      this.recipientId
    );

    if (response.data) return { unviewedCount: response.data.totalUnviewed };
    else return response;
  }

  /**
   * Fetches all notifications.
   *
   * @param {FetchNotificationsType} params - Parameters for filtering and sorting notifications.
   *
   * @returns {Promise<NotificationsApiResponse | SirenErrorType>}
   *   - A `NotificationsApiResponse` object containing fetched notifications, metadata, and pagination information on success.
   *   - A `SirenErrorType` object containing error details if an error occurs.
   *
   */

  async fetchAllNotifications(
    params: FetchNotificationsType
  ): Promise<NotificationsApiResponse | null> {
    this.authorizeUserAction();
    const response = await fetchAllNotifications(
      this.token,
      this.recipientId,
      params
    );

    if (response?.data && response.data.length > 0)
      this.latestNotification = response.data[0];

    return response;
  }

  startRealTimeNotificationFetch(params: FetchNotificationsType): void {
    this.authorizeUserAction();
    let lastFetchedCreatedAt =
      params.start ?? this.latestNotification?.createdAt;

    this.notificationFetchIntervalId = window.setInterval(async () => {
      if (this.tokenValidationStatus !== VerificationStatus.SUCCESS) return;
      const response = await fetchAllNotifications(
        this.token,
        this.recipientId,
        {
          ...params,
          ...(lastFetchedCreatedAt && {
            start: getStartDate(lastFetchedCreatedAt),
          }),
        }
      );

      if (response?.data && response.data.length > 0)
        lastFetchedCreatedAt = response.data[0].createdAt;
      if (this.actionCallbacks?.onNotificationReceived)
        this.actionCallbacks.onNotificationReceived({ data: response?.data });
    }, DATA_FETCH_INTERVAL);
  }

  /**
   * Stops the real-time notification fetching, if active.
   */
  stopRealTimeNotificationFetch(): void {
    clearInterval(this.notificationFetchIntervalId);
  }

  startRealTimeUnviewedCountFetch(): void {
    this.authorizeUserAction();

    this.unViewedCountFetchIntervalId = window.setInterval(async () => {
      if (this.tokenValidationStatus !== VerificationStatus.SUCCESS) return;
      const response = await fetchUnviewedNotificationsCount(
        this.token,
        this.recipientId
      );

      if (this.actionCallbacks?.onUnViewedCountReceived)
        this.actionCallbacks.onUnViewedCountReceived({ data: response.data });

      return response;
    }, DATA_FETCH_INTERVAL);
  }

  /**
   * Stops the real-time unviewed notification count fetching , if active.
   */
  stopRealTimeUnviewedCountFetch(): void {
    clearInterval(this.unViewedCountFetchIntervalId);
  }

  private emitMissingParameterError(): SirenErrorType {
    const response = emitSirenError(
      SirenErrorTypes.ERROR,
      ErrorMap.MISSING_PARAMETER.message,
      ErrorMap.MISSING_PARAMETER.code
    );

    return response;
  }

  /**
   * Marks a specific notification as read by its ID.
   *
   * @param {string} id - ID of the notification to mark as read.
   *
   * @returns {Promise<ApiResponse | SirenErrorType>}
   *   - An `NotificationDetails` object on success, containing details about the notification.
   *   - A `SirenErrorType` object containing error details if an error occurs.
   *
   */

  async markNotificationAsReadById(
    id: string
  ): Promise<NotificationDetails | SirenErrorType> {
    this.authorizeUserAction();
    let response;

    if (id) response = await markAsReadById(this.token, this.recipientId, id);
    else response = this.emitMissingParameterError();

    return response;
  }

  /**
   * Marks all notifications as read
   *
   * @returns {Promise<ActionResponse | SirenErrorType>}
   *   - An `ActionResponse` object on success, contains "SUCCESS" as data.
   *   - A `SirenErrorType` object containing error details if an error occurs.
   */

  async markAllNotificationsAsRead(): Promise<ActionResponse | SirenErrorType> {
    this.authorizeUserAction();
    let response;

    if (this.latestNotification?.createdAt)
      response = await notificationsBulkUpdates(this.token, this.recipientId, {
        until: this.latestNotification.createdAt,
        operation: BulkUpdateType.MARK_AS_READ,
      });
    else response = this.emitMissingParameterError();

    return response;
  }

  /**
   * Deletes a specific notification by its ID.
   *
   * @param {string} id - The ID of the notification to delete.
   *
   * @returns {Promise<ActionResponse | SirenErrorType>}
   *   - An `ActionResponse` object on success, containing details about the operation.
   *   - A `SirenErrorType` object containing error details if an error occurs.
   */
  async deleteNotificationById(
    id: string
  ): Promise<ActionResponse | SirenErrorType> {
    this.authorizeUserAction();
    let response;

    if (id)
      response = await deleteNotificationById(this.token, this.recipientId, id);
    else response = this.emitMissingParameterError();

    return response;
  }

  /**
   * Delete all notifications for the user.
   *
   * @returns {Promise<ActionResponse | SirenErrorType>}
   *   - An `ActionResponse` object on success, containing details about the operation.
   *   - A `SirenErrorType` object containing error details if an error occurs.
   */
  async clearAllNotifications(): Promise<ActionResponse | SirenErrorType> {
    this.authorizeUserAction();
    let response;

    if (this.latestNotification?.createdAt)
      response = await notificationsBulkUpdates(this.token, this.recipientId, {
        until: this.latestNotification.createdAt,
        operation: BulkUpdateType.MARK_AS_DELETED,
      });
    else response = this.emitMissingParameterError();

    return response;
  }

  /**
   * Marks all notifications as viewed for the current user.
   *
   * @returns {Promise<MarkAsViewedResponse | SirenErrorType>}
   *   - A `MarkAsViewedResponse` object on success, containing details about the operation.
   *   - A `SirenErrorType` object containing error details if an error occurs.
   *
   */
  async markNotificationsAsViewed(): Promise<
    MarkAsViewedResponse | SirenErrorType
    > {
    this.authorizeUserAction();
    let response;

    if (this.latestNotification?.createdAt)
      response = await markNotificationsAsViewed(this.token, this.recipientId, {
        lastOpenedAt: this.latestNotification.createdAt,
      });
    else response = this.emitMissingParameterError();
    console.log("markNotificationsAsViewed", response);

    return response;
  }

  private authorizeUserAction() {
    if (this?.tokenValidationStatus === VerificationStatus.FAILED) {
      const errorObj = new SirenError(
        SirenErrorTypes.ERROR,
        ErrorMap.TOKEN_VERIFICATION_FAILED.message,
        ErrorMap.TOKEN_VERIFICATION_FAILED.code
      );

      if (this.onError) this.onError(errorObj.getError());
      throw errorObj;
    }

    return true;
  }
}

if (window) window.Siren = Siren;
