import { useEffect, useRef, useState, type DependencyList } from 'react'

type ApiResourceState<T> = {
  data: T | null
  loading: boolean
  error: string | null
  reload: () => void
}

export function useApiResource<T>(loader: () => Promise<T>, deps: DependencyList = []): ApiResourceState<T> {
  const loaderRef = useRef(loader)
  const [data, setData] = useState<T | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [version, setVersion] = useState(0)

  loaderRef.current = loader

  useEffect(() => {
    let cancelled = false

    setLoading(true)
    setError(null)

    loaderRef.current()
      .then((nextData) => {
        if (cancelled) {
          return
        }

        setData(nextData)
      })
      .catch((nextError: Error) => {
        if (cancelled) {
          return
        }

        setError(nextError.message || '加载失败')
      })
      .finally(() => {
        if (cancelled) {
          return
        }

        setLoading(false)
      })

    return () => {
      cancelled = true
    }
  }, [...deps, version])

  return {
    data,
    loading,
    error,
    reload: () => setVersion((value) => value + 1),
  }
}
