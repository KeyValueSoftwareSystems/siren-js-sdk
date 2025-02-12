import SirenError from './error';
import {
  fetchUnviewedNotificationsCount,
  fetchAllNotifications,
  markAsReadById,
  notificationsBulkUpdates,
  deleteNotificationById,
  markNotificationsAsViewed
} from './api';
import {
  BulkUpdateType,
  ErrorMap,
  SirenErrorTypes,
  DATA_FETCH_INTERVAL,
  EventType
} from './constants/generic';
import { getStartDate, sanitizeSession, emitSirenError } from './utils';

import type {
  FetchNotificationsParamsType,
  InitConfigType,
  ActionCallbackType,
  NotificationsApiResponse,
  NotificationDataType,
  SirenErrorType,
  NotificationDataResponse,
  ActionResponse,
  MarkAsViewedResponse,
  UnviewedCountReturnResponse,
  BulkUpdateParamsType,
  BulkUpdateApiParams,
} from "./types";

export class Siren {
  private token: string;
  private recipientId: string;
  private notificationFetchIntervalId: number | undefined;
  private unViewedCountFetchIntervalId: number | undefined;
  private latestNotification: NotificationDataType | null = null;
  private actionCallbacks: ActionCallbackType | undefined;
  /**
   * Binds specific class methods to ensure the correct `this` context when called.
   * This is necessary for methods that are used asynchronously or passed as callbacks.
   * @private
   */
  private bindMethods() {
    this.fetchUnviewedNotificationsCount = this.fetchUnviewedNotificationsCount.bind(this);
    this.fetchAllNotifications = this.fetchAllNotifications.bind(this);
    this.startRealTimeFetch = this.startRealTimeFetch.bind(this);
    this.stopRealTimeFetch = this.stopRealTimeFetch.bind(this);
    this.markAsReadById = this.markAsReadById.bind(this);
    this.markAsReadByDate = this.markAsReadByDate.bind(this);
    this.deleteById = this.deleteById.bind(this);
    this.deleteByDate = this.deleteByDate.bind(this);
    this.markAllAsViewed = this.markAllAsViewed.bind(this);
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
  constructor({ token, recipientId, onError, actionCallbacks }: InitConfigType) {
    const session = sanitizeSession(token, recipientId, onError, actionCallbacks);

    if (session.data === null)
      throw new SirenError(SirenErrorTypes.CONFIG_ERROR, session.error ?? '', session.code ?? '');

    this.token = session.data?.token || '';
    this.recipientId = session.data?.recipientId || '';
    this.actionCallbacks = actionCallbacks;

    this.bindMethods();
  }

  /**
   * Retrieves the number of unviewed notifications count for the user.
   *
   * @returns {Promise<{ unviewedCount: number }>}
   *   - An object containing the `unviewedCount` on success.
   *
   */
  async fetchUnviewedNotificationsCount(): Promise<UnviewedCountReturnResponse | null> {

    const response = await fetchUnviewedNotificationsCount(this.token, this.recipientId);

    if (response.data)
      return {
        data: { unviewedCount: response.data.totalUnviewed },
        error: null
      };

    return { data: null, error: response.error };
  }

  /**
   * Fetches all notifications.
   *
   * @param {FetchNotificationsParamsType} params - Parameters for filtering and sorting notifications.
   *
   * @returns {Promise<NotificationsApiResponse>}
   * `NotificationsApiResponse` object containing fetched notifications, metadata, and pagination information on success.
   *
   */

  async fetchAllNotifications(
    params: FetchNotificationsParamsType
  ): Promise<NotificationsApiResponse | null> {
    const response = await fetchAllNotifications(this.token, this.recipientId, params);

    if (response && response?.data?.length && response?.data?.length > 0)
      this.latestNotification = response.data[0];

    return response;
  }

  /**
   * This method start real time data fetching based on the provided parameters.
   * @param {object} props - The properties to be passed to the method.
   * @param {EventType} eventType - For identifying the event type. This can be either `NOTIFICATIONS` or `UNVIEWED_COUNT`.
   * @param {FetchNotificationsParamsType} [params] - Parameters for filtering and sorting notifications.
   */
  startRealTimeFetch({
    eventType,
    params
  }: {
    eventType: EventType;
    params?: FetchNotificationsParamsType;
  }): void {
    switch (eventType) {
      case EventType.NOTIFICATION:
        this.startRealTimeNotificationFetch(params ?? {});
        break;
      case EventType.UNVIEWED_COUNT:
        this.startRealTimeUnviewedCountFetch();
        break;
    }
  }

  /**
   * Stops the real-time data fetching , if active.
   *
   * @param {EventType} eventType - For identifying the event type. This can be either `NOTIFICATIONS` or `UNVIEWED_COUNT`.
   */
  stopRealTimeFetch(eventType: EventType): void {
    switch (eventType) {
      case EventType.NOTIFICATION:
        this.stopRealTimeNotificationFetch();
        break;
      case EventType.UNVIEWED_COUNT:
        this.stopRealTimeUnviewedCountFetch();
        break;
    }
  }

  /**
   * Marks a specific notification as read by its ID.
   *
   * @param {string} id - ID of the notification to mark as read.
   *
   * @returns {Promise<NotificationDataType>}
   *  `NotificationDataType` object on success, containing details about the notification.
   *
   */

  async markAsReadById(id: string): Promise<NotificationDataResponse | null> {

    let response;

    if (id) response = await markAsReadById(this.token, this.recipientId, id);
    else response = this.emitMissingParameterError();

    return response;
  }

  /**
   * Marks all notifications as read
   *
   * @param {string} startDate - The date up to which notifications should be marked as read.
   *
   * @returns {Promise<ActionResponse>}
   *   - An `ActionResponse` object on success, contains "SUCCESS" as data.
   */

  async markAsReadByDate(params: BulkUpdateParamsType): Promise<ActionResponse | null> {
    const { startDate, category } = params || {};
    let response;

    if (startDate) {
      const params: BulkUpdateApiParams = {
        until: startDate,
        operation: BulkUpdateType.MARK_AS_READ,
      };

      if(category) params.category = category;
      
      response = await notificationsBulkUpdates(
        this.token,
        this.recipientId,
        params
      );
    } else {
      response = this.emitMissingParameterError();
    }

    return response;
  }

  /**
   * Deletes a specific notification by its ID.
   *
   * @param {string} id - The ID of the notification to delete.
   *
   * @returns {Promise<ActionResponse>}
   *   - An `ActionResponse` object on success, containing details about the operation.
   */

  async deleteById(id: string): Promise<ActionResponse | null> {
    let response;

    if (id) response = await deleteNotificationById(this.token, this.recipientId, id);
    else response = this.emitMissingParameterError();

    return response;
  }

  /**
   * Delete all notifications for the user.
   *
   * @param {string} startDate - The date up to which notifications should be cleared.
   *
   * @returns {Promise<ActionResponse>}
   *   - An `ActionResponse` object on success, containing details about the operation.
   */
  async deleteByDate(params: BulkUpdateParamsType): Promise<ActionResponse | null> {
    const { startDate, isRead, category } = params || {};

    let response;

    if (startDate) {
      const params: BulkUpdateApiParams = {
        until: startDate,
        operation: BulkUpdateType.MARK_AS_DELETED,
      };

      if (isRead !== undefined) params.isRead = isRead;
      if(category) params.category = category;
      
      response = await notificationsBulkUpdates(
        this.token,
        this.recipientId,
        params
      );
    } else {

      response = this.emitMissingParameterError();
    }
    
    return response;
  }

  /**
   * Marks all notifications as viewed for the current user.
   * @param {string} startDate - The date up to which notifications should be marked as viewed.
   *
   * @returns {Promise<MarkAsViewedResponse>}
   *   - A `MarkAsViewedResponse` object on success, containing details about the operation.
   *
   */
  async markAllAsViewed(startDate: string): Promise<MarkAsViewedResponse | null> {
    let response;

    if (startDate)
      response = await markNotificationsAsViewed(this.token, this.recipientId, {
        lastOpenedAt: startDate
      });
    else response = this.emitMissingParameterError();

    return response;
  }

  /**
   * Starts a real-time interval for fetching new notifications.
   *
   * This method fetches notifications based on the provided parameters and
   * calls the `onNotificationReceived` callback with the latest data.
   *
   * @param {FetchNotificationsParamsType} params - Parameters for filtering notifications.
   */
  private startRealTimeNotificationFetch(params: FetchNotificationsParamsType): void {
    let lastFetchedCreatedAt =
      params.start ?? this.latestNotification?.createdAt ?? new Date().toISOString();

    this.notificationFetchIntervalId = window.setInterval(async () => {
      const response = await fetchAllNotifications(this.token, this.recipientId, {
        ...params,
        ...(lastFetchedCreatedAt && {
          start: getStartDate(lastFetchedCreatedAt)
        })
      });

      if (response && response.data?.length && response.data.length > 0)
        lastFetchedCreatedAt = response.data[0].createdAt;
      if (this.actionCallbacks?.onEventReceive)
        this.actionCallbacks.onEventReceive(response, EventType.NOTIFICATION);
    }, DATA_FETCH_INTERVAL);
  }

  /**
   * Stops the real-time notification fetching, if active.
   */
  private stopRealTimeNotificationFetch(): void {
    clearInterval(this.notificationFetchIntervalId);
  }

  /**
   * Starts a real-time interval for getting unviewed notification.
   *
   * This method calls the `onUnViewedCountReceived` callback with the latest data.
   *
   * @param {FetchNotificationsParamsType} params - Parameters for filtering notifications.
   */
  private startRealTimeUnviewedCountFetch(): void {
    this.unViewedCountFetchIntervalId = window.setInterval(async () => {
      const response = await fetchUnviewedNotificationsCount(this.token, this.recipientId);

      if (this.actionCallbacks?.onEventReceive)
        this.actionCallbacks.onEventReceive({ data: response.data }, EventType.UNVIEWED_COUNT);
    }, DATA_FETCH_INTERVAL);
  }

  /**
   * Stops the real-time unviewed notification count fetching , if active.
   */
  private stopRealTimeUnviewedCountFetch(): void {
    clearInterval(this.unViewedCountFetchIntervalId);
  }

  private emitMissingParameterError(): { data: null; error: SirenErrorType } {
    const error = emitSirenError(
      SirenErrorTypes.ERROR,
      ErrorMap.MISSING_PARAMETER.message,
      ErrorMap.MISSING_PARAMETER.code
    );

    return { data: null, error };
  }
}

if (window) window.Siren = Siren;
