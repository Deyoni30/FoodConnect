
import { getAccessToken } from './auth';

const API_URL = "https://kobotrack.alwaysdata.net/api/";

export async function api(
  action: string,
  data: any = {},
  accessToken?: string
) {
  const token = accessToken || getAccessToken();

  const response = await fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...(token
        ? {
            Authorization: `Bearer ${token}`,
          }
        : {}),
    },
    body: JSON.stringify({
      action,
      data,
    }),
  });

  const json = await response.json();

  return json;
}
