import { supabase } from "../auth/supabaseClient"

type HttpOptions = {
  headers?: Record<string, string>
}

async function buildHeaders(extra?: Record<string, string>): Promise<Record<string, string>> {
  const headers: Record<string, string> = {
    ...(extra ?? {}),
  }

  const { data } = await supabase.auth.getSession()
  const token = data.session?.access_token
  if (token) headers.Authorization = `Bearer ${token}`

  return headers
}

export async function httpGet<T = any>(url: string, options: HttpOptions = {}): Promise<T> {
  const headers = await buildHeaders(options.headers)

  const res = await fetch(url, {
    method: "GET",
    headers,
  })

  if (!res.ok) throw new Error(`GET ${url} failed with status ${res.status}`)
  return (await res.json()) as T
}

export async function httpPost<T = any>(url: string, body: any, options: HttpOptions = {}): Promise<T> {
  const headers = await buildHeaders({
    "Content-Type": "application/json",
    ...(options.headers ?? {}),
  })

  const res = await fetch(url, {
    method: "POST",
    headers, 
    body: JSON.stringify(body),
  })

  if (!res.ok) throw new Error(`POST ${url} failed with status ${res.status}`)
  return (await res.json()) as T
}