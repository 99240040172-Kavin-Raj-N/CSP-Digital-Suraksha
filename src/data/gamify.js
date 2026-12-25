import { MISSIONS } from './missions'

export const XP = { lesson: 10, practice: 5, correct: 10, missionBonus: 40, daily: 5 }

export const LEVELS = [
  { name: 'Newcomer', xp: 0 },
  { name: 'Explorer', xp: 80 },
  { name: 'Safe Surfer', xp: 200 },
  { name: 'Protector', xp: 350 },
  { name: 'Guardian', xp: 550 },
  { name: 'Suraksha Champion', xp: 750 },
]

export function levelInfo(xp) {
  let i = 0
  LEVELS.forEach((l, idx) => { if (xp >= l.xp) i = idx })
  const cur = LEVELS[i]
  const next = LEVELS[i + 1] ?? null
  const pct = next ? Math.round(((xp - cur.xp) / (next.xp - cur.xp)) * 100) : 100
  return { index: i, cur, next, pct }
}

export const BADGES = [
  { id: 'first_step', name: 'First step', icon: '👣', desc: 'Finish your first lesson' },
  ...MISSIONS.map((m) => ({
    id: 'mission_' + m.id,
    name: m.badge.name,
    icon: m.badge.icon,
    desc: 'Pass the "' + m.title + '" mission',
  })),
  { id: 'streak_3', name: 'Three-day streak', icon: '🔥', desc: 'Learn on 3 days in a row' },
  { id: 'champion', name: 'Suraksha Champion', icon: '🏆', desc: 'Pass every mission' },
]
