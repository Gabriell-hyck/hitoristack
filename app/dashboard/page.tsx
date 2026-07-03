'use client'

import { useEffect, useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { ProfileAvatar } from '@/components/ProfileAvatar'
import { Button } from '@/components/ui/button'
import { RefreshCw, GitFork, Star, Users, Code } from 'lucide-react'

interface DashboardData {
  user: {
    login: string
    name: string
    avatar_url: string
    bio: string | null
    public_repos: number
    followers: number
    following: number
  }
  totalStars: number
  totalForks: number
  repoCount: number
  languages: Record<string, number>
  contributions: Array<{
    date: string
    count: number
    level: number
  }>
}

export default function DashboardPage() {
  const [data, setData] = useState<DashboardData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchData = async () => {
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
  }

  useEffect(() => {
    fetchData()
  }, [])

  if (loading) {
    return (
      <div className="container px-4 py-8">
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="h-12 w-12 animate-spin rounded-full border-4 border-pink-500 border-t-transparent" />
        </div>
      </div>
    )
  }

  if (error || !data) {
    return (
      <div className="container px-4 py-8">
        <Card>
          <CardContent className="pt-6 text-center">
            <p className="text-red-500">{error || 'No data available'}</p>
            <Button onClick={fetchData} className="mt-4 bg-pink-500 hover:bg-pink-600 text-white">
              Retry
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  const topLanguages = Object.entries(data.languages)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)

  return (
    <div className="container px-4 py-8">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <p className="text-muted-foreground">Real-time GitHub stats</p>
        </div>
        <Button 
          onClick={fetchData} 
          variant="outline" 
          size="sm" 
          className="gap-2 border-pink-200 hover:bg-pink-50 dark:hover:bg-pink-900/20"
        >
          <RefreshCw className="h-4 w-4" /> Refresh
        </Button>
      </div>

      <div className="mb-8">
        <ProfileAvatar 
          name={data.user.name || data.user.login}
          username={data.user.login}
          avatarUrl={data.user.avatar_url}
          bio={data.user.bio}
        />
      </div>

      <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Repositories</CardTitle>
            <Code className="h-4 w-4 text-pink-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{data.repoCount}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Stars</CardTitle>
            <Star className="h-4 w-4 text-pink-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{data.totalStars}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Forks</CardTitle>
            <GitFork className="h-4 w-4 text-pink-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{data.totalForks}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Followers</CardTitle>
            <Users className="h-4 w-4 text-pink-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{data.user.followers}</div>
          </CardContent>
        </Card>
      </div>

      <div className="mb-8">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Contribution Graph</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-7 gap-1">
              {data.contributions.slice(0, 91).map((day, index) => (
                <div
                  key={index}
                  className={cn(
                    'aspect-square w-full rounded-sm transition-colors hover:ring-2 hover:ring-pink-400',
                    getContributionColor(day.level)
                  )}
                  title={`${day.date}: ${day.count} contributions`}
                />
              ))}
            </div>
            <div className="mt-4 flex items-center justify-between text-xs text-muted-foreground">
              <span>Less</span>
              <div className="flex gap-1">
                {[0, 1, 2, 3, 4].map((level) => (
                  <div
                    key={level}
                    className={cn('h-3 w-3 rounded-sm', getContributionColor(level))}
                  />
                ))}
              </div>
              <span>More</span>
            </div>
          </CardContent>
        </Card>
      </div>

      <div>
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Top Languages</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-3">
              {topLanguages.map(([lang, count]) => (
                <div
                  key={lang}
                  className="flex items-center gap-2 rounded-full border border-pink-200 bg-pink-50 px-4 py-2 dark:border-pink-800 dark:bg-pink-900/20"
                >
                  <span className="font-medium">{lang}</span>
                  <span className="text-sm text-muted-foreground">{count} repos</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

function getContributionColor(level: number): string {
  const colors = [
    'bg-pink-50 dark:bg-pink-950/20',
    'bg-pink-200 dark:bg-pink-800/40',
    'bg-pink-400 dark:bg-pink-600/60',
    'bg-pink-600 dark:bg-pink-400/80',
    'bg-pink-800 dark:bg-pink-300',
  ]
  return colors[level] || colors[0]
}

function cn(...classes: (string | undefined | boolean)[]) {
  return classes.filter(Boolean).join(' ')
}