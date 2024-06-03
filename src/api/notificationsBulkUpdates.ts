import { ApiOperationType, BulkUpdateType, ErrorLevelType } from "../constants/generic";
import { httpPost } from "../services/http";
import type { ActionResponse } from "../types";

const operations = {
  [BulkUpdateType.MARK_AS_READ]: ApiOperationType.BULK_READ,
  [BulkUpdateType.MARK_AS_DELETED]: ApiOperationType.BULK_DELETE,
};

const notificationsBulkUpdates = (
  token: string,
  inAppRecipientId: string,
  data: {
    until: string;
    isRead?: boolean;
    operation: BulkUpdateType;
  }
): Promise<ActionResponse> => {
  const path = `api/v2/in-app/recipients/${inAppRecipientId}/notifications/bulk-update`;

  const resp: Promise<ActionResponse> = httpPost(
    {
      path,
      token,
      errorLevel: ErrorLevelType.ERROR,
      operation: operations[data.operation ?? BulkUpdateType.MARK_AS_READ],
    },
    data
  );

  return resp;
};

export default notificationsBulkUpdates;
