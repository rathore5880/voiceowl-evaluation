import { clientEnv } from "@/config/env";

export const apiClient = async <TResponse>(
  path: string,
  init?: RequestInit
): Promise<TResponse> => {
  const url = `${clientEnv.apiBaseUrl}${path}`;

  const res = await fetch(url, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...(init?.headers || {})
    }
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || "Request failed");
  }

  return (await res.json()) as TResponse;
};
