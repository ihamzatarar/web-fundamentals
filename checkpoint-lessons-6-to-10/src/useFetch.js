import { useEffect, useState } from "react"
import axios from "axios"
import { api } from "./api.js"

export function useFetch(url) {
  const [result, setResult] = useState({ url: null, data: null, error: null })
  const [reloadCount, setReloadCount] = useState(0)

  useEffect(() => {
    const controller = new AbortController()
    api.get(url, { signal: controller.signal })
      .then(response => setResult({ url, data: response.data, error: null }))
      .catch(error => {
        if (!axios.isCancel(error)) setResult({ url, data: null, error })
      })
    // switching dealers aborts the old request, so a slow old answer can't land
    return () => controller.abort()
  }, [url, reloadCount])

  // a result saved for another url is never shown, not even for one render
  const isCurrent = result.url === url
  const status = !isCurrent ? "loading" : result.error ? "error" : "success"

  return {
    data: isCurrent ? result.data : null,
    error: isCurrent ? result.error : null,
    status,
    reload: () => setReloadCount(count => count + 1),
  }
}
