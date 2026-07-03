cat > app/api/github/route.ts << 'EOF'
import { NextResponse } from 'next/server'

export async function GET() {
  const contributions = Array.from({ length: 91 }, (_, i) => {
    const date = new Date()
    date.setDate(date.getDate() - (90 - i))
    const count = Math.floor(Math.random() * 8)
    return { date: date.toISOString().split('T')[0], count, level: Math.min(count, 4) }
  })
  return NextResponse.json({
    user: { login: 'pinkydev', name: 'Pinky User', avatar_url: 'https://avatars.githubusercontent.com/u/12345678', bio: 'Full-stack developer', public_repos: 42, followers: 89, following: 34 },
    repoCount: 42, totalStars: 128, totalForks: 56,
    languages: { TypeScript: 15, JavaScript: 12, Python: 8, Go: 4, Rust: 3 },
    contributions
  })
}
EOF