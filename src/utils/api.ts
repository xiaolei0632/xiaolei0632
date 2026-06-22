export type ApiError = {
  success?: false
  error?: string
  message?: string
}

export async function apiFetch<T>(
  input: RequestInfo | URL,
  init?: RequestInit,
): Promise<T> {
  const res = await fetch(input, {
    headers: {
      "Content-Type": "application/json",
      ...(init?.headers ?? {}),
    },
    ...init,
  })

  const contentType = res.headers.get("content-type") || ""
  const isJson = contentType.includes("application/json")
  const data = (isJson ? await res.json() : await res.text()) as unknown

  if (!res.ok) {
    const err = data as ApiError
    const message = err?.error || err?.message || "REQUEST_FAILED"
    throw new Error(message)
  }

  return data as T
}

