import { BellDot, MapPin, Search, Sparkles } from 'lucide-react'
import PhoneFrame from '@/components/PhoneFrame'
import { ErrorState, LoadingState } from '@/components/RequestState'
import { ArticleRow, Pill, PrimaryLink, QuickActionGrid, SectionCard, ToolCard } from '@/components/miniapp-primitives'
import { useApiResource } from '@/hooks/useApiResource'
import { api } from '@/lib/api'

export default function Home() {
  const { data, loading, error, reload } = useApiResource(
    async () => {
      const [home, checkin] = await Promise.all([api.getHomePage(), api.getCheckinOverview()])
      return { home, checkin }
    },
    [],
  )

  return (
    <PhoneFrame>
      {loading && !data ? <LoadingState text="正在加载首页内容..." /> : null}
      {error && !data ? <ErrorState message={error} onRetry={reload} /> : null}

      {data ? (
        <>
          <div className="-mx-4 -mt-3 rounded-b-[36px] bg-[radial-gradient(circle_at_top_left,#3B4ECF_0%,#182A81_42%,#0D1B59_100%)] px-4 pb-7 pt-2 text-white">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-[12px] text-white/80">
                <MapPin className="h-3.5 w-3.5" /> 北京
                <span className="text-white">如何打好一份工</span>
              </div>
              <div className="flex items-center gap-2">
                <button type="button" className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10">
                  <Search className="h-4 w-4" />
                </button>
                <button type="button" className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10">
                  <BellDot className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="mt-5 grid gap-3">
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-[24px] bg-white/10 p-3 backdrop-blur">
                  <p className="text-[11px] text-white/70">{data.home.todayTask.title}</p>
                  <p className="mt-2 text-[13px] leading-5">{data.home.todayTask.description}</p>
                </div>
                <div className="rounded-[24px] bg-white/10 p-3 backdrop-blur">
                  <p className="text-[11px] text-white/70">{data.home.todayTip.title}</p>
                  <p className="mt-2 text-[13px] leading-5">{data.home.todayTip.description}</p>
                </div>
              </div>

              <div className="rounded-[30px] bg-white/12 p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.25)] backdrop-blur">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-[12px] text-white/75">今日摸鱼打卡</p>
                    <div className="mt-2 flex items-end gap-1">
                      <span className="text-6xl font-bold leading-none">{data.checkin.latestRecord?.score ?? data.home.heroResult.score}</span>
                      <span className="pb-1 text-xl">分</span>
                    </div>
                    <div className="mt-3 flex items-center gap-2">
                      <Pill tone="dark">{data.checkin.todayStatusTitle}</Pill>
                      <span className="text-[11px] text-white/70">
                        {data.checkin.checkedInToday ? '今日已打卡，结果已更新。' : '今天还没打卡，先记录一下你的工作状态。'}
                      </span>
                    </div>
                    <p className="mt-3 max-w-[220px] text-[11px] leading-5 text-white/75">{data.checkin.todayStatusSubtitle}</p>
                    <div className="mt-4">
                      <PrimaryLink to="/checkin" inverted>
                        {data.checkin.checkedInToday ? '查看打卡结果' : '立即摸鱼打卡'}
                      </PrimaryLink>
                    </div>
                  </div>
                  <div className="flex h-28 w-28 items-center justify-center rounded-[32px] bg-white/10 text-[68px] shadow-[0_24px_40px_rgba(0,0,0,0.15)]">
                    {data.home.heroResult.emoji}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <SectionCard className="-mt-4">
            <QuickActionGrid items={data.home.quickActions} />
          </SectionCard>

          <SectionCard title="今日状态建议" extra="打卡后承接">
            <div className="space-y-3">
              <div className="rounded-[22px] bg-[#F7F8FD] p-4">
                <p className="text-[13px] font-semibold text-[#1E2235]">连续记录</p>
                <p className="mt-2 text-[12px] leading-5 text-[#69708A]">{data.checkin.rewardProgressText}</p>
              </div>
              <div className="rounded-[22px] bg-[#FFF9F2] p-4">
                <p className="text-[13px] font-semibold text-[#1E2235]">推荐动作</p>
                <p className="mt-2 text-[12px] leading-5 text-[#69708A]">
                  {data.checkin.latestRecord?.suggestion ?? '先完成一次摸鱼打卡，再拿到今天最适合你的动作建议。'}
                </p>
              </div>
              <div className="flex gap-3">
                <PrimaryLink to={`/tests/${data.checkin.recommendedTestId}`}>去做趣味测试</PrimaryLink>
                <PrimaryLink to="/tools" inverted>
                  去看打工指南
                </PrimaryLink>
              </div>
            </div>
          </SectionCard>

          <SectionCard title="打工指南精选" extra="状态承接">
            <div className="space-y-3">
              {data.home.featuredArticles.map((article) => (
                <ArticleRow key={article.id} {...article} />
              ))}
            </div>
          </SectionCard>

          <SectionCard title="模板工具" extra="支持导出/收藏">
            <div className="space-y-3">
              {data.home.featuredTools.map((tool) => (
                <ToolCard key={tool.id} {...tool} />
              ))}
            </div>
          </SectionCard>

          <div className="mt-4 rounded-[28px] bg-[#101D61] p-4 text-white shadow-[0_24px_48px_rgba(16,29,97,0.22)]">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[12px] text-white/65">每日主轴</p>
                <h3 className="mt-1 text-[20px] font-semibold">先打卡，再决定今天该怎么把工打明白</h3>
              </div>
              <Sparkles className="h-6 w-6 text-[#FFD66B]" />
            </div>
          </div>
        </>
      ) : null}
    </PhoneFrame>
  )
}
