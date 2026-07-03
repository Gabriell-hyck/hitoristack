mkdir -p hooks
cat > hooks/useGithub.ts << 'EOF'
import { useState, useEffect, useCallback } from 'react'

interface GitHubData {
  user: {
    login: string
    name: string
    avatar_url: string
    bio: string | null
    public_repos: number
    followers: number
    following: number
  }
  repoCount: number
  totalStars: number
  totalForks: number
  languages: Record<string, number>
  contributions: Array<{
    date: string
    count: number
    level: number
  }>
}

export function useGithubData() {
  const [data, setData] = useState<GitHubData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchData = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const res = await fetch('/api/github')
      if (!res.ok) throw new Error('Failed to fetch')
      const json = await res.json()
      setData(json)
    } catch (err) {
      setError('Failed to load GitHub data')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchData()
  }, [fetchData])

  return { data, loading, error, refresh: fetchData }
}
EOF