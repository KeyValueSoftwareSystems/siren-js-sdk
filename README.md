# Siren JS SDK

The JavaScript JS SDK empowers you to streamline backend interaction and efficiently manage in-app notification inboxes within your JavaScript applications. It seamlessly wraps REST API calls into user-friendly functions, minimizing complexity and accelerating your development process.

## Installation

The easiest way to use js sdk is to install it from npm 

```bash
npm install @siren/js-sdk
```
or from yarn
```bash
yarn add @siren/js-sdk
```

## Usage

You can access the exposed methods by creating an instance of siren

```bash
import Siren from "@siren/js-sdk"

const sirenInstance = new Siren({
        token: "your-user-token",
        recipientId: "your-recipient-id",
        onError: (error) => {
            # error callback function
        });
```
All the exposed functions can be accessed using sirenInstance object.
For example,to fetch all notifications,
```bash
const response = await sirenInstance.fetchAllNotifications({ page: 0, size: 10, isRead: false })
```

## constructor

Siren constructor accepts the following arguments

<table>
    <thead>
        <tr>
            <th>Property</th>
            <th>Description</th>
            <th>Type</th>
            <th>Optional</th>
        </tr>
    </thead>
    <tbody>
        <tr>
            <td>token</td>
            <td>Siren user token</td>
            <td>string</td>
            <td>false</td>
        </tr>
        <tr>
            <td>recipientId</td>
            <td>Siren recipient id</td>
            <td>string</td>
            <td>false</td>
        </tr>
         <tr>
            <td>onError</td>
            <td>To receive error call backs when there is any error </td>
            <td>function</td>
            <td>false</td>
        </tr>
        <tr>
            <td>actionCallbacks</td>
            <td>An object used to specify the callbacks triggered upon fetching the notifications or the unviewed count dynamically </td>
            <td>object</td>
            <td>true</td>
        </tr>
    </tbody>
</table>

```bash
    const sirenInstance = new Siren({
        token: "your-user-token",
        recipientId: "your-recipient-id",
        onError: (error) => {
            # error callback function
        });
        actionCallbacks:{
          onNotificationReceived: (response) => {
            # handle the notification list
          },
          onUnViewedCountReceived:(response) => {
            # handle the unviewed count response   
          },
        },
```
To generate the token and recipientId, follow the below steps
1. Create a new in_app provider account or use an existing one. From the in_app provider account use the `providerIntegrationId`.
2. Create a new API_KEY or use an existing one.
3. Utilize the `providerIntegrationId` and `API_KEY` to make a POST request to the /api/v1/in-app/recipients API. This will generate the user_token and recipient_id.
4. Include the API_KEY as the bearer token in the authorization header of the request.

Api Body
```bash
{ "referenceId": "user-unique-id", "providerIntegrationId": "provider-integration-id-from-siren" }
```

## Siren Methods

### 1. verifyToken
Method to verify validity of the passed tokens. Access to the remaining exposed functions is only granted after invoking this function. Upon successful verification, it returns a 'SUCCESS' string as data.
```bash
await sirenInstance.verifyToken();
```

### 2. fetchUnviewedNotificationsCount
The method to retrieve the count of unviewed notifications
```bash
const { unviewedCount } = await sirenInstance.fetchUnviewedNotificationsCount()
```


### 3. fetchAllNotifications
Method to fetch the paginated list of notifications 
<table>
    <thead>
        <tr>
            <th>Argument</th>
            <th>Description</th>
            <th>Type</th>
            <th>Optional</th>
            <th>Default</th>
        </tr>
    </thead>
    <tbody>
        <tr>
            <td>page</td>
            <td>Represents current page</td>
            <td>number</td>
            <td>false</td>
            <td>0</td>
        </tr>
        <tr>
            <td>size</td>
            <td>Number of items to be fetched in a single call</td>
            <td>number</td>
            <td>false</td>
            <td>10</td>
        </tr>
        <tr>
            <td>start</td>
            <td>Accepts a date string and serves as a filter to fetch notifications created after the specified date. If no value is provided, it defaults to retrieving the first 10 notifications<br />
            eg: 2024-02-19T06:37:33.792+00:00</td>
            <td>string</td>
            <td>false</td>
            <td>null</td>
        </tr>
         <tr>
            <td>end</td>
            <td>Accepts a date string and serves as a filter to fetch notifications created before the specified date. If no value is provided, it defaults to retrieving the first 10 notifications<br />
            eg: 2024-02-19T06:37:33.792+00:00</td>
            <td>string</td>
            <td>false</td>
            <td>null</td>
        </tr>
        <tr>
            <td>isRead</td>
            <td>This filter is used to fetch only read or unread notifications. If not specified, it retrieves both read and unread notifications</td>
            <td>number</td>
            <td>false</td>
            <td>null</td>
        </tr>
    </tbody>
</table>

```bash
const notifications = await sirenInstance.fetchAllNotifications({ page: 0, size: 15, start: '', end: '', isRead: false});
```
type of return value is given below
```bash
 interface Notifications = {
    id: string;
    createdAt?: string;
    message: {
        channel: string;
        header: string;
        subHeader: string;
        body: string;
        actionUrl: string;
        avatar: {
            imageUrl: string;
            actionUrl: string | null;
        }
        additionalData: string;
    }
    requestId: string;
    isRead: boolean;
}[]
```
### 4. startRealTimeNotificationFetch
Method to initiate the real-time fetching of notifications
<table>
    <thead>
        <tr>
            <th>Argument</th>
            <th>Description</th>
            <th>Type</th>
            <th>Optional</th>
            <th>Default</th>
        </tr>
    </thead>
    <tbody>
        <tr>
            <td>page</td>
            <td>Represents the current page</td>
            <td>number</td>
            <td>false</td>
            <td>0</td>
        </tr>
        <tr>
            <td>size</td>
            <td>The number of items to be fetched in a single call</td>
            <td>number</td>
            <td>false</td>
            <td>10</td>
        </tr>
        <tr>
            <td>start</td>
            <td>Accepts a date string and serves as a filter to fetch notifications created before the specified date. If no value is provided, it defaults to retrieving the first 10 notifications</td>
            <td>string</td>
            <td>false</td>
            <td>null</td>
        </tr>
         <tr>
            <td>end</td>
            <td>Accepts a date string and serves as a filter to fetch notifications created before the specified date. If no value is provided, it defaults to retrieving the first 10 notifications</td>
            <td>string</td>
            <td>false</td>
            <td>null</td>
        </tr>
        <tr>
            <td>isRead</td>
            <td>This filter is used to fetch only read or unread notifications. If not specified, it retrieves both read and unread notifications</td>
            <td>number</td>
            <td>false</td>
            <td>null</td>
        </tr>
    </tbody>
</table>

```bash
const notifications = await sirenInstance.startRealTimeNotificationFetch({ page: 0, size: 15, start: '', end: '', isRead: false});
```
These new notifications can be subscribed using the `onNotificationReceived` actionCallback.

### 5. startRealTimeUnviewedCountFetch
Method to initiate real-time tracking of unviewed notification count. It returns the count value after the last markNotificationsAsViewed function call. The count can be subscribed using the onUnViewedCountReceived actionCallback.
```bash
 await sirenInstance.startRealTimeUnviewedCountFetch();
```

### 6. stopRealTimeNotificationFetch
Method to stop the realtime notification fetch
```bash
await sirenInstance.stopRealTimeNotificationFetch();
```

### 7. stopRealTimeUnviewedCountFetch
Method to stop the realtime unviewed count fetch
```bash
await sirenInstance.stopRealTimeUnviewedCountFetch();
```

### 8. markAsReadById
Method to mark a notification as read. Accepts the notification id as an argument
```bash
await sirenInstance.markAsReadById("your-notification-id");
```

### 9. markNotificationsAsReadByDate
Method to mark the notifications as read till the passed date.<br />
Accepts an ISO date string as a parameter
```bash
await sirenInstance.markNotificationsAsReadByDate("2011-10-05T14:48:00.000Z");
```

### 10. deleteNotificationById
Method to delete a notification. Accepts the notification id as an argument
```bash
await sirenInstance.deleteNotificationById("your-notification-id");
```

### 11. deleteNotificationsByDate
Method to delete the notifications till the passed date.<br />
Accepts an ISO date string as a parameter

```bash
await sirenInstance.deleteNotificationsByDate("2011-10-05T14:48:00.000Z");
```

### 12. markNotificationsAsViewed
Method to mark the notifications as viewed till the passed date. Once this is called the unviewed count will get reset to 0 <br />
Accepts an ISO date string as a parameter

```bash
await sirenInstance.markNotificationsAsViewed(""2011-10-05T14:48:00.000Z"");
```
