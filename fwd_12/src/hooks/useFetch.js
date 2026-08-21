import {useState, useEffect} from 'react'

export function useFetch(url) {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)


  useEffect(() => {
    let isActive = true

    async function fetchData() {
        try {
          const res = await fetch(url)
          if (!res.ok) throw new Error(`HTTP  ${res.status}`)

          const json = await res.json()

          if (isActive) {
            setData(json)
            setError(null)
            setLoading(false)
          }
        } catch (err) {
          if (isActive) {
            setError(err.message)
            setData(null)
            setLoading(false)
          }

        }
    }


    fetchData() 

    return () => {
      isActive = false
    }
  }, [url])


  return {data, loading, error}
}
