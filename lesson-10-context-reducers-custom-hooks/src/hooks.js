import { useEffect, useState } from "react"
import axios from "axios"
import { api } from "./api.js"

// url in, { data, status, error } out; pass null to skip fetching
export function useFetch(url) {
  const [data, setData] = useState(null)
  const [status, setStatus] = useState("loading")
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!url) return
    const controller = new AbortController()
    setStatus("loading")
    api.get(url, { signal: controller.signal })
      .then(response => {
        setData(response.data)
        setStatus("success")
      })
      .catch(err => {
        if (axios.isCancel(err)) return
        setError(err)
        setStatus("error")
      })
    return () => controller.abort()
  }, [url])

  return { data, status, error }
}

export function useDebounce(value, delay = 300) {
  const [debounced, setDebounced] = useState(value)

  useEffect(() => {
    const id = setTimeout(() => setDebounced(value), delay)
    return () => clearTimeout(id)
  }, [value, delay])

  return debounced
}
