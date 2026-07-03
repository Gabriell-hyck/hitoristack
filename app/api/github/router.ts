import { NextResponse } from 'next/server'

export async function GET() {
  try {
    const contributions = generateMockContributions()
    
    return NextResponse.json({
      user: {
        login: 'pinkydev',
        name: 'Pinky User',
        avatar_url: 'https://avatars.githubusercontent.com/u/12345678',
        bio: 'Full-stack developer & open source enthusiast',
        public_repos: 42,
        followers: 89,
        following: 34
      },
      repoCount: 42,
      totalStars: 128,
      totalForks: 56,
      languages: {
        'TypeScript': 15,
        'JavaScript': 12,
        'Python': 8,
        'Go': 4,
        'Rust': 3
      },
      contributions
    })
  } catch (error) {
    console.error('GitHub API Error:', error)
    return NextResponse.json(
      { error: 'Failed to fetch GitHub data' },
      { status: 500 }
    )
  }
}

function generateMockContributions() {
  const days = []
  const now = new Date()
  
  for (let i = 90; i >= 0; i--) {
    const date = new Date(now)
    date.setDate(date.getDate() - i)
    
    const count = Math.floor(Math.random() * 8)
    const level = Math.min(count, 4) as 0 | 1 | 2 | 3 | 4
    
    days.push({
      date: date.toISOString().split('T')[0],
      count,
      level
    })
  }
  
  return days
}