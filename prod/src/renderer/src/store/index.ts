// Everything the app saves goes through this file.
// It uses localStorage for now. Moving to a JSON file on disk only means changing
// the four functions at the bottom; the rest of the app already treats them as async.

export type Period = 'daily' | 'weekly' | 'monthly' | 'yearly' | 'life'

export const PERIODS: { id: Period; label: string; scope: string }[] = [
  { id: 'daily', label: 'Daily Goals', scope: 'today' },
  { id: 'weekly', label: 'Weekly Goals', scope: 'this week' },
  { id: 'monthly', label: 'Monthly Goals', scope: 'this month' },
  { id: 'yearly', label: 'Yearly Goals', scope: 'this year' },
  { id: 'life', label: 'Life Goals', scope: 'all time' }
]

// 'check' is a single done / not done. 'days' is logged as a checkbox each day
// (did it today = 1 day), so "gym 4 days a week" adds up across the week.
export type GoalUnit = 'check' | 'days' | 'dollars' | 'hours' | 'minutes' | 'count' | 'custom'

export const UNITS: { id: GoalUnit; label: string }[] = [
  { id: 'check', label: 'done / not done' },
  { id: 'days', label: 'days' },
  { id: 'dollars', label: '$' },
  { id: 'hours', label: 'hours' },
  { id: 'minutes', label: 'minutes' },
  { id: 'count', label: 'times' },
  { id: 'custom', label: 'custom…' }
]

export interface Goal {
  id: string
  name: string
  period: Period
  unit: GoalUnit
  customUnit?: string
  target: number // always 1 for 'check'
}

// 'scale' is a 1–10 rating; 'number' is a measurement such as a bench press in lbs.
export type SurveyKind = 'scale' | 'number'

export interface SurveyQuestion {
  id: string
  label: string
  kind: SurveyKind
  unit?: string
}

export interface Setup {
  goals: Goal[]
  survey: SurveyQuestion[]
}

export interface DayEntry {
  goals: Record<string, number> // goal id -> amount logged that day (1/0 for checkboxes)
  survey: Record<string, number> // question id -> answer
  notes: string
}

// Days are keyed by date, e.g. "2026-01-01", so each year starts fresh.
export type Entries = Record<string, DayEntry>

export const emptyEntry = (): DayEntry => ({ goals: {}, survey: {}, notes: '' })

const SETUP_KEY = 'prod-setup'
const ENTRIES_KEY = 'prod-entries'

function read<T>(key: string): T | null {
  const raw = localStorage.getItem(key)
  return raw ? (JSON.parse(raw) as T) : null
}

export async function loadSetup(): Promise<Setup | null> {
  return read<Setup>(SETUP_KEY)
}

export async function saveSetup(setup: Setup): Promise<void> {
  localStorage.setItem(SETUP_KEY, JSON.stringify(setup))
}

export async function loadEntries(): Promise<Entries> {
  return read<Entries>(ENTRIES_KEY) ?? {}
}

export async function saveEntry(date: string, entry: DayEntry): Promise<void> {
  const entries = read<Entries>(ENTRIES_KEY) ?? {}
  entries[date] = entry
  localStorage.setItem(ENTRIES_KEY, JSON.stringify(entries))
}
