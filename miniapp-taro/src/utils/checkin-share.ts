import Taro from '@tarojs/taro'
import type { CheckinRecord, CheckinShareDraft } from '@/types/content'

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
  Taro.setStorageSync(STORAGE_KEY, draft)
}

export function loadCheckinShareDraft() {
  return Taro.getStorageSync<CheckinShareDraft | null>(STORAGE_KEY) || null
}

export function clearCheckinShareDraft() {
  Taro.removeStorageSync(STORAGE_KEY)
}
