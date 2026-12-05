import { createServerFn } from '@tanstack/react-start'
import { portfolioData } from '#/data/portfolio-data'

export type ContributionLevel = 0 | 1 | 2 | 3 | 4

export interface ContributionDay {
  date: string
  count: number
  level: ContributionLevel
}

export interface ContributionMonthLabel {
  label: string
  weekIndex: number
}

export interface GithubContributionsData {
  status: 'ok' | 'unavailable'
  username: string
  profileUrl: string
  totalContributions: number
  activeDays: number
  longestStreak: number
  weeks: (ContributionDay | null)[][]
  monthLabels: ContributionMonthLabel[]
}

const CACHE_TTL_MS = 3600_000
const MONTH_NAMES = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
] as const

let cachedData: { expiresAt: number; data: GithubContributionsData } | null =
  null

function resolveGithubProfile(): { username: string; profileUrl: string } {
  const githubSocial = portfolioData.socials.find(
    (s) => s.name.toLowerCase() === 'github',
  )
  const profileUrl = githubSocial?.url ?? 'https://github.com/FauzanTrisuladana'
  const match = /github\.com\/([^/?#]+)/i.exec(profileUrl)
  return {
    username: match?.[1] ?? 'FauzanTrisuladana',
    profileUrl,
  }
}

function clampLevel(raw: number): ContributionLevel {
  if (raw <= 0) return 0
  if (raw === 1) return 1
  if (raw === 2) return 2
  if (raw === 3) return 3
  return 4
}

function buildCalendar(days: ContributionDay[]): {
  totalContributions: number
  activeDays: number
  longestStreak: number
  weeks: (ContributionDay | null)[][]
  monthLabels: ContributionMonthLabel[]
} {
  const sorted = [...days].sort((a, b) => a.date.localeCompare(b.date))
  if (sorted.length === 0) {
    return {
      totalContributions: 0,
      activeDays: 0,
      longestStreak: 0,
      weeks: [],
      monthLabels: [],
    }
  }

  let totalContributions = 0
  let activeDays = 0
  let longestStreak = 0
  let currentStreak = 0

  for (const day of sorted) {
    totalContributions += day.count
    if (day.count > 0) {
      activeDays += 1
      currentStreak += 1
      if (currentStreak > longestStreak) longestStreak = currentStreak
    } else {
      currentStreak = 0
    }
  }

  const weeks: (ContributionDay | null)[][] = []
  const firstDate = new Date(`${sorted[0].date}T00:00:00Z`)
  const firstDow = firstDate.getUTCDay()

  let currentWeek: (ContributionDay | null)[] = Array.from(
    { length: firstDow },
    () => null,
  )

  for (const day of sorted) {
    currentWeek.push(day)
    if (currentWeek.length === 7) {
      weeks.push(currentWeek)
      currentWeek = []
    }
  }

  if (currentWeek.length > 0) {
    while (currentWeek.length < 7) currentWeek.push(null)
    weeks.push(currentWeek)
  }

  const monthLabels: ContributionMonthLabel[] = []
  let lastMonth = -1
  let lastLabelWeek = -99

  for (let weekIndex = 0; weekIndex < weeks.length; weekIndex++) {
    const validDays = weeks[weekIndex].filter(
      (d): d is ContributionDay => d !== null,
    )
    if (validDays.length === 0) continue
    const sample =
      weekIndex === 0 ? validDays[validDays.length - 1] : validDays[0]
    const month = new Date(`${sample.date}T00:00:00Z`).getUTCMonth()
    if (month !== lastMonth) {
      lastMonth = month
      if (weekIndex - lastLabelWeek >= 2) {
        monthLabels.push({
          label: MONTH_NAMES[month] ?? '',
          weekIndex,
        })
        lastLabelWeek = weekIndex
      }
    }
  }

  return {
    totalContributions,
    activeDays,
    longestStreak,
    weeks,
    monthLabels,
  }
}

async function fetchFromGithubHtml(
  username: string,
): Promise<ContributionDay[] | null> {
  const res = await fetch(
    `https://github.com/users/${encodeURIComponent(username)}/contributions`,
    {
      headers: {
        Accept: 'text/html',
        'User-Agent': 'cv-portofolio-ssr',
      },
      signal: AbortSignal.timeout(4500),
    },
  )
  if (!res.ok) return null
  const html = await res.text()

  const tooltipCounts = new Map<string, number>()
  const tooltipRegex =
    /<tool-tip[^>]*\bfor="([^"]+)"[^>]*>([\s\S]*?)<\/tool-tip>/g
  let tipMatch: RegExpExecArray | null
  while ((tipMatch = tooltipRegex.exec(html)) !== null) {
    const id = tipMatch[1]
    const text = tipMatch[2].replace(/<[^>]+>/g, '').trim()
    const countMatch = /(\d+)\s+contributions?\s+on/i.exec(text)
    tooltipCounts.set(id, countMatch ? Number.parseInt(countMatch[1], 10) : 0)
  }

  const days: ContributionDay[] = []
  const cellRegex = /<td\b([^>]*)>/g
  let cellMatch: RegExpExecArray | null
  while ((cellMatch = cellRegex.exec(html)) !== null) {
    const attrs = cellMatch[1]
    const dateMatch = /\bdata-date="(\d{4}-\d{2}-\d{2})"/.exec(attrs)
    const levelMatch = /\bdata-level="([0-4])"/.exec(attrs)
    if (!dateMatch || !levelMatch) continue

    const idMatch = /\bid="([^"]+)"/.exec(attrs)
    const count = idMatch ? (tooltipCounts.get(idMatch[1]) ?? 0) : 0
    days.push({
      date: dateMatch[1],
      count,
      level: clampLevel(Number.parseInt(levelMatch[1], 10)),
    })
  }

  return days.length > 0 ? days : null
}

async function fetchFromContributionsApi(
  username: string,
): Promise<ContributionDay[] | null> {
  const res = await fetch(
    `https://github-contributions-api.jogruber.de/v4/${encodeURIComponent(username)}?y=last`,
    {
      headers: { Accept: 'application/json' },
      signal: AbortSignal.timeout(4500),
    },
  )
  if (!res.ok) return null
  const json = (await res.json()) as {
    contributions?: Array<{ date: string; count: number; level: number }>
  }
  if (!Array.isArray(json.contributions) || json.contributions.length === 0) {
    return null
  }
  return json.contributions.map((item) => ({
    date: item.date,
    count: Number(item.count) || 0,
    level: clampLevel(Number(item.level) || 0),
  }))
}

// Fetch live GitHub contribution calendar for the portfolio owner
export const getGithubContributions = createServerFn({ method: 'GET' }).handler(
  async (): Promise<GithubContributionsData> => {
    const { username, profileUrl } = resolveGithubProfile()

    if (cachedData && cachedData.expiresAt > Date.now()) {
      return cachedData.data
    }

    try {
      const days =
        (await fetchFromGithubHtml(username)) ??
        (await fetchFromContributionsApi(username))

      if (!days || days.length === 0) {
        return {
          status: 'unavailable',
          username,
          profileUrl,
          totalContributions: 0,
          activeDays: 0,
          longestStreak: 0,
          weeks: [],
          monthLabels: [],
        }
      }

      const calendar = buildCalendar(days)
      const data: GithubContributionsData = {
        status: 'ok',
        username,
        profileUrl,
        ...calendar,
      }

      cachedData = {
        expiresAt: Date.now() + CACHE_TTL_MS,
        data,
      }
      return data
    } catch {
      return {
        status: 'unavailable',
        username,
        profileUrl,
        totalContributions: 0,
        activeDays: 0,
        longestStreak: 0,
        weeks: [],
        monthLabels: [],
      }
    }
  },
)
