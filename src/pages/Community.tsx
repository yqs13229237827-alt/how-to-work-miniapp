import { useEffect, useState } from 'react'
import PhoneFrame from '@/components/PhoneFrame'
import { ErrorState, LoadingState } from '@/components/RequestState'
import { Pill, PostCard, RankingList, SectionCard } from '@/components/miniapp-primitives'
import { useApiResource } from '@/hooks/useApiResource'
import { api } from '@/lib/api'
import { clearCheckinShareDraft, loadCheckinShareDraft } from '@/lib/checkin-share'
import { useMiniappStore } from '@/store/useMiniappStore'
import type { CheckinShareDraft, CommunityPost as CommunityPostItem } from '../../shared/types'

export default function Community() {
  const likedPostIds = useMiniappStore((state) => state.likedPostIds)
  const togglePostLike = useMiniappStore((state) => state.togglePostLike)
  const { data, loading, error, reload } = useApiResource(
    async () => {
      const [rankingUsers, communityPosts] = await Promise.all([api.getRankings(), api.getCommunityPosts()])
      return { rankingUsers, communityPosts }
    },
    [],
  )
  const [posts, setPosts] = useState<CommunityPostItem[]>([])
  const [actionMessage, setActionMessage] = useState<string | null>(null)
  const [publishing, setPublishing] = useState(false)
  const [draft, setDraft] = useState<CheckinShareDraft | null>(() => loadCheckinShareDraft())

  useEffect(() => {
    if (data) {
      setPosts(data.communityPosts)
    }
  }, [data])

  async function handlePublish() {
    setPublishing(true)
    setActionMessage(null)

    try {
      const nextDraft = draft ?? loadCheckinShareDraft()
      const created = await api.createCommunityPost({
        author: '职场小海豹',
        title: nextDraft?.title ?? `我刚完成今日摸鱼打卡，来晒一下今天的职场状态 ${new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' })}`,
        content: nextDraft?.content ?? '今天的标签挺真实，我准备把状态、最想逃避的事和一句行动建议一起发出来，看看有没有同类打工人。',
        topic: nextDraft?.topic ?? '#摸鱼打卡',
        cover: nextDraft?.cover ?? '🫠',
      })
      setPosts((current) => [created, ...current])
      if (nextDraft) {
        clearCheckinShareDraft()
        setDraft(null)
      }
      setActionMessage(nextDraft ? '已根据刚刚的打卡结果生成动态并发布到广场' : '摸鱼动态已写入 SQLite 并发布到广场')
    } catch (nextError) {
      setActionMessage(nextError instanceof Error ? nextError.message : '发动态失败')
    } finally {
      setPublishing(false)
    }
  }

  async function handleLike(postId: string) {
    if (likedPostIds.includes(postId)) {
      return
    }

    try {
      const result = await api.likeCommunityPost(postId)
      togglePostLike(postId)
      setPosts((current) => current.map((item) => (item.id === postId ? { ...item, likes: result.likes } : item)))
    } catch (nextError) {
      setActionMessage(nextError instanceof Error ? nextError.message : '点赞失败')
    }
  }

  return (
    <PhoneFrame>
      <div className="pt-2">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-[22px] font-semibold text-[#1E2235]">摸鱼广场</h1>
            <p className="text-[12px] text-[#8A90A8]">晒打卡、看共鸣、顺手找同类打工人</p>
          </div>
          <button type="button" onClick={handlePublish} className="rounded-full bg-[#7B61FF] px-4 py-2 text-[12px] font-semibold text-white">
            {publishing ? '发布中...' : '发动态'}
          </button>
        </div>

        <div className="mt-4 flex gap-2">
          <Pill>摸鱼广场</Pill>
          <Pill tone="warning">今日共鸣</Pill>
          <Pill tone="warning">本周榜</Pill>
        </div>
      </div>

      {actionMessage ? <p className="mt-4 text-[12px] text-[#3E9966]">{actionMessage}</p> : null}
      {loading && !data ? <div className="mt-4"><LoadingState text="正在加载社区内容..." /></div> : null}
      {error && !data ? <div className="mt-4"><ErrorState message={error} onRetry={reload} /></div> : null}

      {data ? (
        <>
          {draft ? (
            <SectionCard title='待发布打卡' extra='来自刚刚的摸鱼打卡'>
              <div className='space-y-3'>
                <div className='overflow-hidden rounded-[26px] bg-[linear-gradient(135deg,#7B61FF_0%,#5868FF_55%,#18276D_100%)] p-4 text-white'>
                  <div className='flex items-start justify-between gap-4'>
                    <div>
                      <p className='text-[12px] text-white/70'>默认发帖卡片</p>
                      <p className='mt-2 text-[20px] font-semibold'>{draft.tag}</p>
                    </div>
                    <div className='rounded-[18px] bg-white/12 px-3 py-2 text-center'>
                      <p className='text-[10px] text-white/65'>摸鱼值</p>
                      <p className='mt-1 text-[20px] font-semibold'>{draft.score}</p>
                    </div>
                  </div>
                  <p className='mt-4 text-[12px] leading-6 text-white/80'>{draft.summary}</p>
                  <p className='mt-3 rounded-[18px] bg-white/10 px-3 py-3 text-[12px] leading-6 text-white/82'>{draft.suggestion}</p>
                </div>
                <div className='rounded-[22px] bg-[#F7F8FD] p-4'>
                  <p className='text-[12px] font-semibold text-[#1E2235]'>{draft.title}</p>
                  <p className='mt-2 text-[12px] leading-6 text-[#69708A]'>{draft.content}</p>
                </div>
              </div>
            </SectionCard>
          ) : null}

          <SectionCard title="今日最常见状态" extra="适合发同款">
            <div className="grid grid-cols-3 gap-3">
              {[
                { title: '表演型忙碌', desc: '看起来在线，实际在控节奏' },
                { title: '高压潜水型', desc: '消息很多，但人想潜水' },
                { title: '佛系续命型', desc: '先稳住，再决定冲不冲' },
              ].map((item) => (
                <div key={item.title} className="rounded-[22px] bg-[#F7F8FD] p-4">
                  <p className="text-[13px] font-semibold text-[#1E2235]">{item.title}</p>
                  <p className="mt-2 text-[11px] leading-5 text-[#69708A]">{item.desc}</p>
                </div>
              ))}
            </div>
          </SectionCard>

          <SectionCard title="本周榜单" extra="成就传播入口">
            <RankingList items={data.rankingUsers} />
          </SectionCard>

          <div className="mt-4 space-y-3">
            {posts.map((post) => (
              <PostCard
                key={post.id}
                author={post.author}
                title={post.title}
                content={post.content}
                likes={post.likes}
                comments={post.comments}
                favorites={post.favorites}
                topic={post.topic}
                cover={post.cover}
                liked={likedPostIds.includes(post.id)}
                onToggleLike={() => handleLike(post.id)}
              />
            ))}
          </div>
        </>
      ) : null}
    </PhoneFrame>
  )
}
