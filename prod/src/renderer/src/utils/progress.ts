import type { Entries, Goal, Period } from '@/store'

// ---- Dates ----------------------------------------------------------------

/** "2026-01-01" style key in local time. These sort correctly as plain strings. */
export const dateKey = (d: Date): string =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`

/** Day 1 is January 1st. */
export const dateForDay = (year: number, day: number): Date => new Date(year, 0, day)

const parseKey = (key: string): Date => {
  const [y, m, d] = key.split('-').map(Number)
  return new Date(y, m - 1, d)
}

/** Weeks run Monday to Sunday. */
const weekStart = (key: string): string => {
  const d = parseKey(key)
  const sinceMonday = (d.getDay() + 6) % 7
  return dateKey(new Date(d.getFullYear(), d.getMonth(), d.getDate() - sinceMonday))
}

/** Is `key` in the same period as `day`, and not after it? */
const countsToward = (period: Period, key: string, day: string): boolean => {
  if (key > day) return false
  switch (period) {
    case 'daily':
      return key === day
    case 'weekly':
      return weekStart(key) === weekStart(day)
    case 'monthly':
      return key.slice(0, 7) === day.slice(0, 7)
    case 'yearly':
      return key.slice(0, 4) === day.slice(0, 4)
    case 'life':
      return true
  }
}

// ---- Progress -------------------------------------------------------------

/** How much has been logged toward a goal in its period, as of `day`. */
export const goalTotal = (goal: Goal, entries: Entries, day: string): number =>
  Object.entries(entries).reduce(
    (sum, [key, entry]) =>
      countsToward(goal.period, key, day) ? sum + (entry.goals[goal.id] ?? 0) : sum,
    0
  )

export const isDone = (goal: Goal, entries: Entries, day: string): boolean =>
  goalTotal(goal, entries, day) >= goal.target

/** How many of these goals are complete, as of `day`. */
export const score = (goals: Goal[], entries: Entries, day: string) => ({
  done: goals.filter((g) => isDone(g, entries, day)).length,
  total: goals.length
})

// ---- Colours --------------------------------------------------------------

export type Tier = 'red' | 'orange' | 'green' | 'gold'

/** Gold is perfect; the other cut-offs are thirds. 2/5 is orange, 4/5 is green. */
export const tierFor = (done: number, total: number): Tier => {
  const fraction = total === 0 ? 0 : done / total
  if (fraction >= 1) return 'gold'
  if (fraction >= 2 / 3) return 'green'
  if (fraction >= 1 / 3) return 'orange'
  return 'red'
}

export const TIER_BG: Record<Tier, string> = {
  red: 'bg-red-500',
  orange: 'bg-orange-500',
  green: 'bg-green-500',
  gold: 'bg-yellow-400'
}

// ---- Display --------------------------------------------------------------

export const unitLabel = (goal: Goal): string => {
  switch (goal.unit) {
    case 'check':
      return ''
    case 'dollars':
      return '$'
    case 'count':
      return 'times'
    case 'custom':
      return goal.customUnit ?? ''
    default:
      return goal.unit
  }
}

/** "$40", "3 hours", "2 days". */
export const formatAmount = (goal: Goal, amount: number): string =>
  goal.unit === 'dollars' ? `$${amount}` : `${amount} ${unitLabel(goal)}`.trim()
