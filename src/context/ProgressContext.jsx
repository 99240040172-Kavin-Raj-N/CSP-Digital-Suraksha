import { createContext, useContext, useEffect, useState, useCallback, useRef } from 'react'
import { supabase } from '../lib/supabase'
import { useAuth } from './AuthContext'
import { MISSIONS, PASS_MARK } from '../data/missions'
import { BADGES, XP } from '../data/gamify'

const Ctx = createContext(null)
export const useProgress = () => useContext(Ctx)

const dayStr = (d = new Date()) => d.toLocaleDateString('en-CA') // YYYY-MM-DD, local time
const yesterdayStr = () => { const d = new Date(); d.setDate(d.getDate() - 1); return dayStr(d) }

export function ProgressProvider({ children }) {
  const { user } = useAuth()
  const [profile, setProfile] = useState(null)
  const profileRef = useRef(null)
  const badgesRef = useRef([])
  const [missions, setMissions] = useState({})
  const [badges, setBadges] = useState([])
  const [newBadge, setNewBadge] = useState(null)
  const [error, setError] = useState('')
  const [progressLoading, setProgressLoading] = useState(true)

 useEffect(() => {
  let live = true

  async function load() {
    const [p, m, b] = await Promise.all([
      supabase.from('profiles')
        .select('*')
        .eq('id', user.id)
        .maybeSingle(),

      supabase.from('mission_progress')
        .select('*')
        .eq('user_id', user.id),

      supabase.from('user_badges')
        .select('badge_id')
        .eq('user_id', user.id),
    ])

    if (!live) return

    if (p.error || m.error || b.error) {
      setError('We could not load your progress. Check your internet and refresh the page.')
      setProgressLoading(false)
      return
    }

    let prof = p.data

    if (!prof) {
      const ins = await supabase
        .from('profiles')
        .insert({
          id: user.id,
          display_name: user.user_metadata?.display_name || 'Friend'
        })
        .select()
        .single()

      if (!live) return

      if (ins.error || !ins.data) {
        setError('We could not load your progress. Check your internet and refresh the page.')
        setProgressLoading(false)
        return
      }

      prof = ins.data
    }

    profileRef.current = prof

    setMissions(
      Object.fromEntries(
        m.data.map((r) => [r.mission_id, r])
      )
    )

    const loadedBadges = b.data.map((r) => r.badge_id)

    badgesRef.current = loadedBadges
    setBadges(loadedBadges)

    setProfile(prof)
    setProgressLoading(false)
  }

  load()

  return () => {
    live = false
  }
}, [user.id])

  const grantBadge = useCallback(async (id, have) => {
    if (have.includes(id)) return have
    const { error: e } = await supabase.from('user_badges').insert({ user_id: user.id, badge_id: id })
    if (e) return have
    setNewBadge(BADGES.find((x) => x.id === id))
    const next = [...have, id]
    badgesRef.current = next
    return next
  }, [user.id])

  // Adds XP and updates the daily streak. Returns the badge list after any streak badge.
  const award = useCallback(async (xp, have) => {
    const current = profileRef.current
    if (!current) return have
    const today = dayStr()
    let streak = current.streak || 0
    if (current.last_active !== today) {
      streak = current.last_active === yesterdayStr() ? streak + 1 : 1
    }
    const patch = { xp: (current.xp || 0) + xp, streak, last_active: today }
    const { error: e } = await supabase.from('profiles').update(patch).eq('id', user.id)
    if (e) { setError('Your progress could not be saved. Please try again.'); return have }
    const nextProfile = { ...current, ...patch }
    profileRef.current = nextProfile
    setProfile(nextProfile)
    return streak >= 3 ? grantBadge('streak_3', have) : have
  }, [user.id, grantBadge])

  const save = async (row) => {
    const full = { user_id: user.id, updated_at: new Date().toISOString(), ...row }
    const { error: e } = await supabase.from('mission_progress').upsert(full, { onConflict: 'user_id,mission_id' })
    if (e) { setError('Your progress could not be saved. Please try again.'); return false }
    setMissions((prev) => ({ ...prev, [row.mission_id]: { ...prev[row.mission_id], ...full } }))
    return true
  }

  const markLesson = async (missionId, idx, practiceCorrect = false) => {
    const cur = missions[missionId] ?? { lessons_done: 0, best_score: 0, completed: false }
    if (idx + 1 <= cur.lessons_done) return true
    const ok = await save({ mission_id: missionId, lessons_done: idx + 1, best_score: cur.best_score, completed: cur.completed })
    if (!ok) return false
    let have = await award(XP.lesson + (practiceCorrect ? XP.practice : 0), badgesRef.current)
    have = await grantBadge('first_step', have)
    badgesRef.current = have
    setBadges(have)
    return true
  }

  const awardActivity = async (points = XP.daily) => {
    let have = await award(points, badgesRef.current)
    badgesRef.current = have
    setBadges(have)
    return true
  }

  const finishQuiz = async (missionId, correct, total) => {
    const m = MISSIONS.find((x) => x.id === missionId)
    const cur = missions[missionId] ?? { best_score: 0, completed: false }
    const passed = correct >= PASS_MARK
    const gain = Math.max(0, correct - cur.best_score) * XP.correct
    const justCompleted = passed && !cur.completed
    const bonus = justCompleted ? XP.missionBonus : 0
    const ok = await save({
      mission_id: missionId,
      lessons_done: m.lessons.length,
      best_score: Math.max(correct, cur.best_score),
      completed: cur.completed || passed,
    })
    if (!ok) return { gain: 0, bonus: 0, passed }
    let have = await award(gain + bonus, badgesRef.current)
    if (justCompleted) {
      have = await grantBadge('mission_' + missionId, have)
      const doneCount = MISSIONS.filter((x) => x.id === missionId || missions[x.id]?.completed).length
      if (doneCount === MISSIONS.length) have = await grantBadge('champion', have)
    }
    badgesRef.current = have
    setBadges(have)
    return { gain, bonus, passed }
  }

  if (error && !profile) return <p className="center-msg" role="alert">{error}</p>
  if (!profile) return <p className="center-msg">Loading your progress…</p>

  return (
    <Ctx.Provider value={{
  profile,
  missions,
  badges,
  newBadge,
  setNewBadge,
  error,
  setError,
  progressLoading,
  markLesson,
  finishQuiz,
  awardActivity
}}>
      {children}
    </Ctx.Provider>
  )
}
