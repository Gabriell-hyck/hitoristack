cat > lib/github.ts << 'EOF'
const GITHUB_TOKEN = process.env.GITHUB_TOKEN
const GITHUB_USERNAME = process.env.GITHUB_USERNAME

export async function getGitHubUser() {
  const res = await fetch(`https://api.github.com/users/${GITHUB_USERNAME}`, {
    headers: { Authorization: `token ${GITHUB_TOKEN}`, Accept: 'application/vnd.github.v3+json' },
    next: { revalidate: 3600 }
  })
  if (!res.ok) throw new Error(`GitHub API error: ${res.status}`)
  return res.json()
}

export async function getGitHubRepos() {
  const res = await fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=100`, {
    headers: { Authorization: `token ${GITHUB_TOKEN}`, Accept: 'application/vnd.github.v3+json' },
    next: { revalidate: 3600 }
  })
  if (!res.ok) throw new Error(`GitHub API error: ${res.status}`)
  return res.json()
}

export async function getGitHubStats() {
  const [user, repos] = await Promise.all([getGitHubUser(), getGitHubRepos()])
  const totalStars = repos.reduce((acc, repo) => acc + repo.stargazers_count, 0)
  const totalForks = repos.reduce((acc, repo) => acc + repo.forks_count, 0)
  const languages = repos.map(repo => repo.language).filter(Boolean).reduce((acc, lang) => { acc[lang] = (acc[lang] || 0) + 1; return acc }, {})
  return { user, repos, totalStars, totalForks, languages, repoCount: repos.length }
}
EOF