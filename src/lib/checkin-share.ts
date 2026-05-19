import type { CheckinRecord, CheckinShareDraft } from '../../shared/types'

const STORAGE_KEY = 'moyu-checkin-share-draft'

const coverByMood = {
  energetic: '⚡',
  steady: '🙂',
  slacking: '🫠',
  drained: '🥲',
} as const

export function buildCheckinShareDraft(record: CheckinRecord): CheckinShareDraft {
  return {
    title: `今日打卡：${record.tag}`,
    content: `今天的摸鱼值 ${record.score} 分，状态是「${record.tag}」。${record.summary} 今日建议：${record.suggestion}`,
    topic: '#摸鱼打卡',
    cover: coverByMood[record.moodState],
    score: record.score,
    tag: record.tag,
    summary: record.summary,
    suggestion: record.suggestion,
    date: record.date,
  }
}

export function saveCheckinShareDraft(draft: CheckinShareDraft) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(draft))
}

export function loadCheckinShareDraft() {
  const rawDraft = localStorage.getItem(STORAGE_KEY)
  if (!rawDraft) {
    return null
  }

  try {
    return JSON.parse(rawDraft) as CheckinShareDraft
  } catch {
    localStorage.removeItem(STORAGE_KEY)
    return null
  }
}

export function clearCheckinShareDraft() {
  localStorage.removeItem(STORAGE_KEY)
}
