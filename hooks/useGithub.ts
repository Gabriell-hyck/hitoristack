cat > hooks/useGithub.ts << 'EOF'
import { useState, useEffect, useCallback } from 'react'
export function useGithubData() {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const fetchData = useCallback(async () => {
    setLoading(true); setError(null)
    try { const res = await fetch('/api/github'); const json = await res.json(); setData(json) }
    catch (err) { setError('Failed to load GitHub data') }
    finally { setLoading(false) }
  }, [])
  useEffect(() => { fetchData() }, [fetchData])
  return { data, loading, error, refresh: fetchData }
}
EOF