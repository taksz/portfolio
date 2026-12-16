import { useEffect, useState } from 'react'
import { USER } from '../data.js'

const KEY = 'gh-stats-v1' // mude a versão se o formato de summarize() mudar
const TTL = 60 * 60 * 1000 // 1 hora

// Resume a resposta da API: conta linguagens ignorando forks.
export function summarize(user, repos) {
  if (!user?.login || !Array.isArray(repos)) return null
  const langs = {}
  repos.filter((r) => !r.fork && r.language).forEach((r) => (langs[r.language] = (langs[r.language] || 0) + 1))
  return { repos: user.public_repos, followers: user.followers, since: new Date(user.created_at).getFullYear(), langs }
}

function readCache() {
  try {
    const c = JSON.parse(localStorage.getItem(KEY))
    const valid = typeof c?.at === 'number' && c.data && typeof c.data.langs === 'object' && c.data.langs !== null
    const age = valid ? Date.now() - c.at : -1
    return age >= 0 && age < TTL ? c.data : null
  } catch {
    return null
  }
}

function writeCache(data) {
  try {
    localStorage.setItem(KEY, JSON.stringify({ at: Date.now(), data }))
  } catch {
    /* navegador sem armazenamento: segue sem cache */
  }
}

// Números públicos do GitHub, guardados por 1 hora para não estourar o limite da API.
export function useGithubStats() {
  const [stats, setStats] = useState(readCache)

  useEffect(() => {
    if (stats) return
    const ctrl = new AbortController()
    const get = (path) => fetch(`https://api.github.com/users/${USER}${path}`, { signal: ctrl.signal }).then((r) => r.json())
    Promise.all([get(''), get('/repos?per_page=100')])
      .then(([u, repos]) => {
        const s = summarize(u, repos)
        if (s) {
          writeCache(s)
          setStats(s)
        }
      })
      .catch(() => {})
    return () => ctrl.abort()
  }, [stats])

  return stats
}
