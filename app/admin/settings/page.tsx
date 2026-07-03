mkdir -p app/admin/settings
cat > app/admin/settings/page.tsx << 'EOF'
'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Switch } from '@/components/ui/switch'
import { useState } from 'react'
import { Globe, Palette, Bell, Shield } from 'lucide-react'

export default function AdminSettings() {
  const [settings, setSettings] = useState({
    siteName: 'PinkyVerse',
    siteDescription: 'A super app built with Next.js and Tailwind',
    darkMode: true,
    analytics: false,
    comments: true,
    registration: true,
  })

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <Globe className="h-4 w-4 text-pink-500" />
            General Settings
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="text-sm font-medium">Site Name</label>
            <Input
              value={settings.siteName}
              onChange={(e) => setSettings({ ...settings, siteName: e.target.value })}
            />
          </div>
          <div>
            <label className="text-sm font-medium">Site Description</label>
            <Input
              value={settings.siteDescription}
              onChange={(e) => setSettings({ ...settings, siteDescription: e.target.value })}
            />
          </div>
          <Button className="bg-pink-500 hover:bg-pink-600 text-white">
            Save General Settings
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <Palette className="h-4 w-4 text-pink-500" />
            Appearance
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium">Dark Mode Default</p>
              <p className="text-xs text-muted-foreground">Enable dark mode by default for new users</p>
            </div>
            <Switch
              checked={settings.darkMode}
              onCheckedChange={(checked) => setSettings({ ...settings, darkMode: checked })}
            />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium">Pink Theme</p>
              <p className="text-xs text-muted-foreground">Customize the pink color scheme</p>
            </div>
            <input type="color" className="h-10 w-10 rounded-md cursor-pointer" defaultValue="#ec4899" />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <Bell className="h-4 w-4 text-pink-500" />
            Features
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium">Analytics</p>
              <p className="text-xs text-muted-foreground">Track user behavior and site stats</p>
            </div>
            <Switch
              checked={settings.analytics}
              onCheckedChange={(checked) => setSettings({ ...settings, analytics: checked })}
            />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium">Blog Comments</p>
              <p className="text-xs text-muted-foreground">Allow users to comment on blog posts</p>
            </div>
            <Switch
              checked={settings.comments}
              onCheckedChange={(checked) => setSettings({ ...settings, comments: checked })}
            />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium">User Registration</p>
              <p className="text-xs text-muted-foreground">Allow new users to create accounts</p>
            </div>
            <Switch
              checked={settings.registration}
              onCheckedChange={(checked) => setSettings({ ...settings, registration: checked })}
            />
          </div>
          <Button className="bg-pink-500 hover:bg-pink-600 text-white">
            Save Feature Settings
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
EOF