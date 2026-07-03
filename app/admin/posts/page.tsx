cat > app/admin/posts/page.tsx << 'EOF'
'use client'
import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Plus, Edit, Trash2, Eye, Search, Calendar, Heart } from 'lucide-react'

interface BlogPost { id: string; title: string; excerpt: string; date: string; status: 'published' | 'draft'; likes: number }
const mockPosts: BlogPost[] = [
  { id: '1', title: 'Getting Started with Next.js 14', excerpt: 'Learn the new features...', date: '2026-06-15', status: 'published', likes: 42 },
  { id: '2', title: 'Mastering Tailwind CSS', excerpt: 'Advanced techniques...', date: '2026-06-12', status: 'published', likes: 38 },
  { id: '3', title: 'Building Interactive UIs with Framer Motion', excerpt: 'Create smooth animations...', date: '2026-06-10', status: 'draft', likes: 0 },
]

export default function AdminPosts() {
  const [posts, setPosts] = useState(mockPosts)
  const [search, setSearch] = useState('')
  const filtered = posts.filter(p => p.title.toLowerCase().includes(search.toLowerCase()))
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input placeholder="Search posts..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-9" />
        </div>
        <Button className="gap-2 bg-pink-500 hover:bg-pink-600 text-white"><Plus className="h-4 w-4" /> New Post</Button>
      </div>
      <Card><CardHeader><CardTitle className="text-base">All Posts ({filtered.length})</CardTitle></CardHeader>
        <CardContent>
          {filtered.map((post) => (
            <div key={post.id} className="flex flex-col gap-3 rounded-lg border p-4 hover:bg-pink-50 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-3">
                  <h3 className="font-medium">{post.title}</h3>
                  <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${post.status === 'published' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>{post.status}</span>
                </div>
                <div className="mt-1 flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1"><Calendar className="h-3 w-3" /> {post.date}</span>
                  <span className="flex items-center gap-1"><Heart className="h-3 w-3 fill-pink-500 text-pink-500" /> {post.likes}</span>
                </div>
              </div>
              <div className="flex gap-2">
                <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-pink-500"><Eye className="h-4 w-4" /></Button>
                <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-blue-500"><Edit className="h-4 w-4" /></Button>
                <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-red-500" onClick={() => setPosts(posts.filter(p => p.id !== post.id))}><Trash2 className="h-4 w-4" /></Button>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  )
}
EOF