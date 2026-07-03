cat > types/index.ts << 'EOF'
export interface User { id: string; name: string; email: string; role: 'admin' | 'user'; avatar?: string; createdAt: string }
export interface Post { id: string; title: string; slug: string; content: string; excerpt: string; status: 'published' | 'draft'; likes: number; views: number; createdAt: string; updatedAt: string; authorId: string }
export interface ContributionDay { date: string; count: number; level: 0 | 1 | 2 | 3 | 4 }
EOF