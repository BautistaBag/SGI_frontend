import { useEffect, useState, useCallback } from 'react'

export const useFetch = (asyncFunction, immediate = true) => {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [data, setData] = useState(null)

  const execute = useCallback(async (...args) => {
    setLoading(true)
    setError(null)
    try {
      const response = await asyncFunction(...args)
      setData(response)
      return response
    } catch (err) {
      const errorMessage = err.response?.data?.detail || err.message
      setError(errorMessage)
      throw err
    } finally {
      setLoading(false)
    }
  }, [asyncFunction])

  useEffect(() => {
    if (immediate) {
      execute()
    }
  }, [execute, immediate])

  return { data, loading, error, execute }
}
