mkdir -p app/admin/github
cat > app/admin/github/page.tsx << 'EOF'
'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useState } from 'react'
import { GitBranch, Key, User, RefreshCw } from 'lucide-react'

export default function AdminGithub() {
  const [username, setUsername] = useState('')
  const [token, setToken] = useState('')

  const handleSave = () => {
    console.log('Saving:', { username, token })
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <Key className="h-4 w-4 text-pink-500" />
            GitHub Configuration
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="text-sm font-medium">GitHub Username</label>
            <div className="flex items-center gap-2">
              <User className="h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Enter GitHub username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />
            </div>
          </div>
          <div>
            <label className="text-sm font-medium">Personal Access Token</label>
            <div className="flex items-center gap-2">
              <Key className="h-4 w-4 text-muted-foreground" />
              <Input
                type="password"
                placeholder="Enter GitHub token"
                value={token}
                onChange={(e) => setToken(e.target.value)}
              />
            </div>
            <p className="mt-1 text-xs text-muted-foreground">
              Token needs: repo, read:user, and user:email permissions
            </p>
          </div>
          <Button onClick={handleSave} className="bg-pink-500 hover:bg-pink-600 text-white">
            Save Configuration
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <GitBranch className="h-4 w-4 text-pink-500" />
            GitHub Status
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Connection Status</span>
              <span className="flex items-center gap-2 text-sm text-green-600 dark:text-green-400">
                <span className="h-2 w-2 rounded-full bg-green-500" />
                Connected
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Username</span>
              <span className="font-medium">pinkydev</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Total Repositories</span>
              <span className="font-medium">42</span>
            </div>
            <Button 
              variant="outline" 
              size="sm" 
              className="w-full gap-2 border-pink-200 hover:bg-pink-50 dark:hover:bg-pink-900/20"
            >
              <RefreshCw className="h-4 w-4" />
              Refresh Data
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
EOF