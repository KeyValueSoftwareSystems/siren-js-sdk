import { fetch as fetchPolyfill } from "whatwg-fetch";
import type { FetchNotificationsType } from "../types";

const addQueryParams = (
  url: string,
  params: FetchNotificationsType
): string => {
  const queryString = Object.entries(params)
    .map((key) => `${encodeURIComponent(key[0])}=${encodeURIComponent(key[1])}`)
    .join("&");

  return url.includes("?") ? `${url}&${queryString}` : `${url}?${queryString}`;
};

const fetch: (
  input: RequestInfo,
  init?: RequestInit,
  queryParams?: FetchNotificationsType
) => Promise<Response> = (input, init, queryParams) => {
  const urlWithParams = queryParams
    ? addQueryParams(input as string, queryParams)
    : (input as string);

  return typeof window !== "undefined" && "fetch" in window
    ? window.fetch(urlWithParams, init)
    : fetchPolyfill(urlWithParams, init);
};

export default fetch;
