cat > components/GithubStats.tsx << 'EOF'
'use client'

import { useEffect, useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from './ui/card'
import { Activity } from 'lucide-react'

export function GithubStats() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1000)
    return () => clearTimeout(timer)
  }, [])

  if (loading) {
    return (
      <Card>
        <CardContent className="pt-6">
          <div className="flex items-center justify-center py-8">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-pink-500 border-t-transparent" />
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-base">
          <Activity className="h-5 w-5 text-pink-500" />
          Contribution Graph
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-7 gap-1">
          {Array.from({ length: 91 }).map((_, i) => (
            <div
              key={i}
              className="aspect-square w-full rounded-sm bg-pink-200 dark:bg-pink-800/40 transition-colors hover:ring-2 hover:ring-pink-400"
            />
          ))}
        </div>
        <div className="mt-4 flex items-center justify-between text-xs text-muted-foreground">
          <span>Less</span>
          <div className="flex gap-1">
            <div className="h-3 w-3 rounded-sm bg-pink-50 dark:bg-pink-950/20" />
            <div className="h-3 w-3 rounded-sm bg-pink-200 dark:bg-pink-800/40" />
            <div className="h-3 w-3 rounded-sm bg-pink-400 dark:bg-pink-600/60" />
            <div className="h-3 w-3 rounded-sm bg-pink-600 dark:bg-pink-400/80" />
            <div className="h-3 w-3 rounded-sm bg-pink-800 dark:bg-pink-300" />
          </div>
          <span>More</span>
        </div>
      </CardContent>
    </Card>
  )
}
EOF