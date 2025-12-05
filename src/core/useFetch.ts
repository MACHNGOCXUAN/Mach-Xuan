import { useState } from "react"

export const useFetch = (baseUrl: string) => {
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState(null);

  const request = async <T>(url: string, option?: RequestInit): Promise<T | null> => {
    setIsLoading(true)
    setError(null)
    try {
      const response = await fetch(baseUrl + url, {
        headers: {
          "Content-Type": "application/json"
        },
        ...option
      })

      if(!response.ok) {
        throw new Error("Error fetching data")
      }

      return await response.json();
    } catch (error) {
      setError((error as Error).message)
      setIsLoading(false)
      return null;
    } finally {
      setIsLoading(false)
    }
  }

  const get = <T>(url: string) => request<T>(url, { method: "GET" })
  const post = <T>(url: string, data: any) => request<T>(url, {
    method: "POST",
    body: JSON.stringify(data)
  })

  const put = <T>(url: string, data: any) => request<T>(url, {
    method: "PUT",
    body: JSON.stringify(data)
  })
  const del = <T>(url: string) => request<T>(url, { method: "DELETE" })
  return { isLoading, error, get, post, put, del }
}