import { ref, computed } from 'vue'
import { locale } from '../i18n'

const USERNAME = 'kenaut'
const MAX_ITEMS = 6

const actionTexts = {
  CreateEvent: {
    zh_CN: '创建了仓库',
    zh_TW: '建立了儲存庫',
    en: 'Created a repository',
    ja: 'リポジトリを作成',
    es: 'Creó un repositorio',
    uk: 'Створив репозиторій',
    ko: '저장소 생성',
  },
  PushEvent: {
    zh_CN: '推送了新提交',
    zh_TW: '推送了新提交',
    en: 'Pushed new commits',
    ja: '新しいコミットをプッシュ',
    es: 'Envió nuevos commits',
    uk: 'Надіслав нові коміти',
    ko: '새 커밋 푸시',
  },
  ReleaseEvent: {
    zh_CN: '发布了新版本',
    zh_TW: '發布了新版本',
    en: 'Published a new release',
    ja: '新しいリリースを公開',
    es: 'Publicó una nueva versión',
    uk: 'Опублікував новий реліз',
    ko: '새 릴리스 게시',
  },
  PublicEvent: {
    zh_CN: '公开了仓库',
    zh_TW: '公開了儲存庫',
    en: 'Made the repository public',
    ja: 'リポジトリを公開',
    es: 'Hizo público el repositorio',
    uk: 'Зробив репозиторій публічним',
    ko: '저장소 공개',
  },
}

const events = ref([])

const CACHE_KEY = 'github-activity'
const CACHE_TTL = 15 * 60 * 1000

function readCache() {
  try {
    const cached = JSON.parse(localStorage.getItem(CACHE_KEY))
    if (cached && Array.isArray(cached.events)) return cached
  } catch {
    // ignore invalid cache
  }
  return null
}

async function fetchActivity() {
  const cached = readCache()
  if (cached && Date.now() - cached.savedAt < CACHE_TTL) {
    events.value = cached.events
    return
  }

  try {
    const response = await fetch(
      `https://api.github.com/users/${USERNAME}/events/public?per_page=30`,
      { headers: { Accept: 'application/vnd.github+json' } }
    )
    if (!response.ok) throw new Error(`GitHub API responded with ${response.status}`)

    const data = await response.json()
    if (!Array.isArray(data)) throw new Error('Unexpected GitHub API response')

    events.value = data
    localStorage.setItem(CACHE_KEY, JSON.stringify({ savedAt: Date.now(), events: data }))
  } catch (error) {
    console.error('Failed to load GitHub activity:', error)
    events.value = cached?.events || []
  }
}

fetchActivity()

export const activity = computed(() => {
  const seen = new Set()
  const items = []

  for (const event of events.value) {
    const texts = actionTexts[event.type]
    const repo = event.repo?.name
    if (!texts || !repo || seen.has(repo)) continue
    if (event.type === 'CreateEvent' && event.payload?.ref_type !== 'repository') continue

    seen.add(repo)
    items.push({ repo, text: texts[locale.value] || texts.en })
    if (items.length === MAX_ITEMS) break
  }

  return items
})
