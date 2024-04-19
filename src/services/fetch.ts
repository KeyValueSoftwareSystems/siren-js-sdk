import { fetch as fetchPolyfill } from "whatwg-fetch";
import type { FetchNotificationsParamsType } from "../types";

const addQueryParams = (
  url: string,
  params: FetchNotificationsParamsType
): string => {
  const queryString = Object.entries(params)
    .map((key) => `${encodeURIComponent(key[0])}=${encodeURIComponent(key[1])}`)
    .join("&");

  return url.includes("?") ? `${url}&${queryString}` : `${url}?${queryString}`;
};

const fetch: (
  input: RequestInfo,
  init?: RequestInit,
  queryParams?: FetchNotificationsParamsType
) => Promise<Response> = (input, init, queryParams) => {
  const urlWithParams = queryParams
    ? addQueryParams(input as string, queryParams)
    : (input as string);

  return typeof window !== "undefined" && "fetch" in window
    ? window.fetch(urlWithParams, init)
    : fetchPolyfill(urlWithParams, init);
};

export default fetch;
