export async function apiFetch(
  path: string,
  options: RequestInit = {}
): Promise<Response> {

  const BASE_URL = "http://localhost:8080";

  const res = await fetch(BASE_URL + path, {
    ...options,
    credentials: "include", // <-- for JWT-cookie
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {}),
    },
  });

  return res;
}
