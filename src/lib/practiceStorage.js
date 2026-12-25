const eventName = 'digital-suraksha:practice-updated'

function storageKey(userId) {
  return `digital-suraksha:practice:v1:${userId || 'guest'}`
}

function emptyData() {
  return {
    scenarios: {},
    challenge: {},
    lessonChecks: {},
    daily: { date: null, lessonIds: [], challenge: false },
  }
}

export function readPracticeData(userId) {
  try {
    const parsed = JSON.parse(localStorage.getItem(storageKey(userId)) || '{}')
    return {
      scenarios: parsed.scenarios && typeof parsed.scenarios === 'object' ? parsed.scenarios : {},
      challenge: parsed.challenge && typeof parsed.challenge === 'object' ? parsed.challenge : {},
      lessonChecks: parsed.lessonChecks && typeof parsed.lessonChecks === 'object' ? parsed.lessonChecks : {},
      daily: parsed.daily && typeof parsed.daily === 'object'
        ? { date: null, lessonIds: [], challenge: false, ...parsed.daily }
        : emptyData().daily,
    }
  } catch {
    return emptyData()
  }
}

function writePracticeData(userId, data) {
  try {
    localStorage.setItem(storageKey(userId), JSON.stringify(data))
    window.dispatchEvent(new CustomEvent(eventName))
    return true
  } catch {
    return false
  }
}

function todayData(data) {
  const today = getLocalDateKey()
  if (data.daily?.date === today) return data.daily
  return { date: today, lessonIds: [], challenge: false }
}

export function recordScenarioResult(userId, scenarioId, result) {
  const data = readPracticeData(userId)
  const previous = data.scenarios[scenarioId] || { attempts: 0, bestPercent: 0, lastPercent: 0, safeChoices: 0, decisions: 0 }
  data.scenarios[scenarioId] = {
    attempts: previous.attempts + 1,
    bestPercent: Math.max(previous.bestPercent || 0, result.percent),
    lastPercent: result.percent,
    safeChoices: (previous.safeChoices || 0) + result.safeChoices,
    decisions: (previous.decisions || 0) + result.decisions,
    lastPlayedAt: new Date().toISOString(),
  }
  writePracticeData(userId, data)
  return data
}

export function recordDailyChallenge(userId, date, answer) {
  const data = readPracticeData(userId)
  data.challenge = { date, ...answer }
  const daily = todayData(data)
  daily.challenge = true
  data.daily = daily
  const saved = writePracticeData(userId, data)
  return saved ? data.challenge : null
}

export function recordLessonCheck(userId, missionId, lessonIndex, result) {
  const data = readPracticeData(userId)
  const missionChecks = data.lessonChecks[missionId] || {}
  const previous = missionChecks[lessonIndex] || { attempts: 0, correct: false }
  const record = {
    correct: Boolean(result.correct),
    attempts: (previous.attempts || 0) + Math.max(1, result.attempts || 1),
    selected: result.selected ?? null,
    reviewedAt: new Date().toISOString(),
  }
  data.lessonChecks[missionId] = { ...missionChecks, [lessonIndex]: record }

  const daily = todayData(data)
  const lessonId = `${missionId}:${lessonIndex}`
  if (!daily.lessonIds.includes(lessonId)) daily.lessonIds = [...daily.lessonIds, lessonId]
  data.daily = daily

  return writePracticeData(userId, data) ? data.lessonChecks : data.lessonChecks
}

export function getLocalDateKey(date = new Date()) {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

export function practiceEventName() {
  return eventName
}
