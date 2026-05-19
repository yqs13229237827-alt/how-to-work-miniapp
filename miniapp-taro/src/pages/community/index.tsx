import { useCallback, useState } from 'react'
import { Button, Text, View } from '@tarojs/components'
import Taro, { useDidShow } from '@tarojs/taro'
import LoadState from '@/components/load-state'
import PageShell from '@/components/page-shell'
import { createCommunityPost, getCommunityPosts, getRankings, likeCommunityPost } from '@/services/content'
import type { CheckinShareDraft, CommunityPost, RankingUser } from '@/types/content'
import { clearCheckinShareDraft, loadCheckinShareDraft } from '@/utils/checkin-share'
import './index.scss'

type CommunityPayload = {
  rankings: RankingUser[]
  posts: CommunityPost[]
}

export default function CommunityPage() {
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [payload, setPayload] = useState<CommunityPayload | null>(null)
  const [publishing, setPublishing] = useState(false)
  const [message, setMessage] = useState('')
  const [draft, setDraft] = useState<CheckinShareDraft | null>(null)

  const loadData = useCallback(async () => {
    try {
      setLoading(true)
      setError('')
      const [rankings, posts] = await Promise.all([getRankings(), getCommunityPosts()])
      setDraft(loadCheckinShareDraft())
      setPayload({ rankings, posts })
    } catch (err) {
      setError(err instanceof Error ? err.message : '社区加载失败')
    } finally {
      setLoading(false)
    }
  }, [])

  useDidShow(() => {
    void loadData()
  })

  const handlePublish = async () => {
    try {
      setPublishing(true)
      setMessage('')
      const nextDraft = draft ?? loadCheckinShareDraft()
      const created = await createCommunityPost({
        author: '职场小海豹',
        title: nextDraft?.title ?? '我刚完成今日摸鱼打卡，来晒一下今天的职场状态',
        content: nextDraft?.content ?? '今天的标签挺真实，我准备把状态、最想逃避的事和一句行动建议一起发出来，看看有没有同类打工人。',
        topic: nextDraft?.topic ?? '#摸鱼打卡',
        cover: nextDraft?.cover ?? '🫠',
      })
      setPayload((current) =>
        current
          ? {
              ...current,
              posts: [created, ...current.posts],
            }
          : current,
      )
      if (nextDraft) {
        clearCheckinShareDraft()
        setDraft(null)
      }
      setMessage(nextDraft ? '已按刚刚的打卡结果生成动态并发布到广场' : '摸鱼动态已发布到广场')
    } catch (err) {
      setMessage(err instanceof Error ? err.message : '发动态失败')
    } finally {
      setPublishing(false)
    }
  }

  const handleLike = async (postId: string) => {
    try {
      const response = await likeCommunityPost(postId)
      setPayload((current) =>
        current
          ? {
              ...current,
              posts: current.posts.map((post) => (post.id === postId ? { ...post, likes: response.likes } : post)),
            }
          : current,
      )
    } catch (err) {
      setMessage(err instanceof Error ? err.message : '点赞失败')
    }
  }

  return (
    <PageShell title='摸鱼广场' subtitle='晒打卡、看共鸣、顺手找同类打工人'>
      <LoadState loading={loading} error={error} onRetry={loadData} />

      {payload ? (
        <>
          {draft ? (
            <View className='section-card'>
              <View className='section-card__header'>
                <Text className='section-card__title'>待发布打卡</Text>
                <Text className='section-card__extra'>来自刚刚的摸鱼打卡</Text>
              </View>
              <View className='draft-board'>
                <View className='draft-board__top'>
                  <View>
                    <Text className='draft-board__caption'>默认发帖卡片</Text>
                    <Text className='draft-board__tag'>{draft.tag}</Text>
                  </View>
                  <View className='draft-board__score'>
                    <Text className='draft-board__score-label'>摸鱼值</Text>
                    <Text className='draft-board__score-value'>{draft.score}</Text>
                  </View>
                </View>
                <Text className='draft-board__summary'>{draft.summary}</Text>
                <View className='draft-board__suggestion'>
                  <Text className='draft-board__suggestion-title'>今日建议</Text>
                  <Text className='draft-board__suggestion-desc'>{draft.suggestion}</Text>
                </View>
                <View className='draft-board__footer'>
                  <Text className='draft-board__topic'>{draft.topic}</Text>
                  <Text className='draft-board__cover'>{draft.cover}</Text>
                </View>
              </View>
              <View className='draft-copy'>
                <Text className='draft-copy__title'>{draft.title}</Text>
                <Text className='draft-copy__content'>{draft.content}</Text>
              </View>
            </View>
          ) : null}

          <View className='community-top'>
            <View>
              <Text className='community-top__title'>看看大家今天都是什么状态</Text>
              <Text className='community-top__desc'>这里更适合晒摸鱼打卡、共鸣文案和今天的行动建议。</Text>
            </View>
            <Button className='community-top__button' onClick={handlePublish} loading={publishing}>
              {publishing ? '发布中' : '发动态'}
            </Button>
          </View>

          {message ? <Text className='community-message'>{message}</Text> : null}

          <View className='section-card'>
            <View className='section-card__header'>
              <Text className='section-card__title'>今日最常见状态</Text>
              <Text className='section-card__extra'>适合发同款</Text>
            </View>
            <View className='status-grid'>
              {[
                { title: '表演型忙碌', desc: '看起来在线，实际在控节奏' },
                { title: '高压潜水型', desc: '消息很多，但人想潜水' },
                { title: '佛系续命型', desc: '先稳住，再决定冲不冲' },
              ].map((item) => (
                <View key={item.title} className='status-card'>
                  <Text className='status-card__title'>{item.title}</Text>
                  <Text className='status-card__desc'>{item.desc}</Text>
                </View>
              ))}
            </View>
          </View>

          <View className='section-card'>
            <View className='section-card__header'>
              <Text className='section-card__title'>本周榜单</Text>
              <Text className='section-card__extra'>成就传播入口</Text>
            </View>
            {payload.rankings.map((item, index) => (
              <View key={item.id} className='ranking-row'>
                <Text className='ranking-row__index'>{index + 1}</Text>
                <View className='ranking-row__body'>
                  <Text className='ranking-row__name'>{item.name}</Text>
                  <Text className='ranking-row__badge'>{item.badge}</Text>
                </View>
                <Text className='ranking-row__score'>{item.score} 积分</Text>
              </View>
            ))}
          </View>

          <View className='section-card'>
            <View className='section-card__header'>
              <Text className='section-card__title'>广场动态</Text>
              <Text className='section-card__extra'>UGC 互动</Text>
            </View>
            {payload.posts.map((post) => (
              <View key={post.id} className='post-card'>
                <View className='post-card__header'>
                  <View>
                    <Text className='post-card__author'>{post.author}</Text>
                    <Text className='post-card__topic'>{post.topic}</Text>
                  </View>
                  <Text className='post-card__cover'>{post.cover}</Text>
                </View>
                <Text className='post-card__title'>{post.title}</Text>
                <Text className='post-card__content'>{post.content}</Text>
                <View className='post-card__footer'>
                  <Text className='post-card__meta'>点赞 {post.likes}</Text>
                  <Text className='post-card__meta'>评论 {post.comments}</Text>
                  <Text className='post-card__meta'>收藏 {post.favorites}</Text>
                  <Button className='post-card__like' onClick={() => handleLike(post.id)}>
                    点赞
                  </Button>
                </View>
              </View>
            ))}
          </View>
        </>
      ) : null}
    </PageShell>
  )
}
