import { ref } from 'vue'

const USERNAME = 'kenaut'
const CACHE_KEY = 'github-stats'
const CACHE_TTL = 15 * 60 * 1000

export const githubStats = ref({
  repos: null,
  issues: null,
  prs: null,
  merged: null,
})

function readCache() {
  try {
    const cached = JSON.parse(localStorage.getItem(CACHE_KEY))
    if (cached && cached.stats) return cached
  } catch {
    // ignore invalid cache
  }
  return null
}

async function fetchJson(url) {
  const response = await fetch(url, {
    headers: { Accept: 'application/vnd.github+json' },
  })
  if (!response.ok) throw new Error(`GitHub API responded with ${response.status}`)
  return response.json()
}

async function fetchStats() {
  const cached = readCache()
  if (cached && Date.now() - cached.savedAt < CACHE_TTL) {
    githubStats.value = cached.stats
    return
  }
  if (cached) githubStats.value = cached.stats

  try {
    const searchUrl = (query) =>
      `https://api.github.com/search/issues?q=${encodeURIComponent(query)}&per_page=1`

    const [user, issues, prs, merged] = await Promise.all([
      fetchJson(`https://api.github.com/users/${USERNAME}`),
      fetchJson(searchUrl(`author:${USERNAME} type:issue`)),
      fetchJson(searchUrl(`author:${USERNAME} type:pr`)),
      fetchJson(searchUrl(`author:${USERNAME} type:pr is:merged`)),
    ])

    const stats = {
      repos: user.public_repos,
      issues: issues.total_count,
      prs: prs.total_count,
      merged: merged.total_count,
    }

    githubStats.value = stats
    localStorage.setItem(CACHE_KEY, JSON.stringify({ savedAt: Date.now(), stats }))
  } catch (error) {
    console.error('Failed to load GitHub stats:', error)
    if (cached) githubStats.value = cached.stats
  }
}

fetchStats()
