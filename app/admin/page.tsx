cat > app/admin/page.tsx << 'EOF'
'use client'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { FileText, Users, GitBranch, Star, TrendingUp, Activity } from 'lucide-react'
export default function AdminOverview() {
  const stats = [
    { label: 'Total Posts', value: '12', icon: FileText, trend: '+2 this month' },
    { label: 'GitHub Repos', value: '42', icon: GitBranch, trend: 'Active' },
    { label: 'Total Stars', value: '128', icon: Star, trend: '+15 this month' },
    { label: 'Followers', value: '89', icon: Users, trend: '+3 this month' },
  ]
  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.label}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">{stat.label}</CardTitle>
              <stat.icon className="h-4 w-4 text-pink-500" />
            </CardHeader>
            <CardContent><div className="text-2xl font-bold">{stat.value}</div><p className="text-xs text-muted-foreground">{stat.trend}</p></CardContent>
          </Card>
        ))}
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <Card><CardHeader><CardTitle className="text-base flex items-center gap-2"><Activity className="h-4 w-4 text-pink-500" /> Recent Activity</CardTitle></CardHeader>
          <CardContent>
            {[1,2,3,4].map((i) => (
              <div key={i} className="flex items-center gap-3 border-b pb-3 last:border-0">
                <div className="rounded-full bg-pink-100 p-2 dark:bg-pink-900/30"><GitBranch className="h-4 w-4 text-pink-500" /></div>
                <div className="flex-1"><p className="text-sm">Updated repository: project-{i}</p><p className="text-xs text-muted-foreground">2 hours ago</p></div>
              </div>
            ))}
          </CardContent>
        </Card>
        <Card><CardHeader><CardTitle className="text-base flex items-center gap-2"><TrendingUp className="h-4 w-4 text-pink-500" /> Top Languages</CardTitle></CardHeader>
          <CardContent>
            {[['TypeScript',15],['JavaScript',12],['Python',8],['Go',4],['Rust',3]].map(([lang, count]) => (
              <div key={lang} className="flex items-center justify-between">
                <span className="text-sm font-medium">{lang}</span>
                <div className="flex items-center gap-2">
                  <div className="h-2 w-32 rounded-full bg-pink-100 dark:bg-pink-900/30">
                    <div className="h-full rounded-full bg-pink-500" style={{ width: `${(Number(count)/42)*100}%` }} />
                  </div>
                  <span className="text-sm text-muted-foreground">{count}</span>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
EOF