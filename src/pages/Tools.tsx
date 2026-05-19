import { BookOpenText, CircleCheckBig, Flame } from 'lucide-react'
import PhoneFrame from '@/components/PhoneFrame'
import { ErrorState, LoadingState } from '@/components/RequestState'
import { ArticleRow, Pill, SectionCard, ToolCard } from '@/components/miniapp-primitives'
import { useApiResource } from '@/hooks/useApiResource'
import { api } from '@/lib/api'

export default function Tools() {
  const { data, loading, error, reload } = useApiResource(
    async () => {
      const [articles, tools, profile, checkin] = await Promise.all([
        api.getKnowledgeArticles(),
        api.getToolTemplates(),
        api.getProfile(),
        api.getCheckinOverview(),
      ])
      return { articles, tools, profile, checkin }
    },
    [],
  )

  return (
    <PhoneFrame>
      <div className="pt-2">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-[22px] font-semibold text-[#1E2235]">打工指南</h1>
            <p className="text-[12px] text-[#8A90A8]">先测状态，再学方法，再用模板把动作落下来</p>
          </div>
          <div className="flex h-11 w-11 items-center justify-center rounded-[18px] bg-[#F1EEFF] text-[#7B61FF]">
            <BookOpenText className="h-5 w-5" />
          </div>
        </div>

        {loading && !data ? <div className="mt-4"><LoadingState text="正在加载打工指南内容..." /></div> : null}
        {error && !data ? <div className="mt-4"><ErrorState message={error} onRetry={reload} /></div> : null}

        {data ? (
          <>
            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="rounded-[24px] bg-[#0F1C60] p-4 text-white shadow-[0_24px_48px_rgba(15,28,96,0.18)]">
                <Flame className="h-5 w-5 text-[#FFD66B]" />
                <p className="mt-3 text-[12px] text-white/65">连续打卡</p>
                <p className="mt-1 text-[28px] font-bold">{data.profile.streakDays} 天</p>
              </div>
              <div className="rounded-[24px] bg-white p-4 shadow-[0_20px_40px_rgba(16,24,70,0.06)]">
                <CircleCheckBig className="h-5 w-5 text-[#52C58A]" />
                <p className="mt-3 text-[12px] text-[#8A90A8]">已收藏模板</p>
                <p className="mt-1 text-[28px] font-bold text-[#1E2235]">{data.profile.favorites.toString().padStart(2, '0')}</p>
              </div>
            </div>

            <div className="mt-3 grid grid-cols-2 gap-3">
              <div className="rounded-[24px] bg-white p-4 shadow-[0_20px_40px_rgba(16,24,70,0.06)]">
                <p className="text-[12px] text-[#8A90A8]">当前积分</p>
                <p className="mt-1 text-[28px] font-bold text-[#1E2235]">{data.profile.points}</p>
                <p className="mt-2 text-[12px] leading-5 text-[#69708A]">完成摸鱼打卡、测试和分享都能累计，用于解锁勋章和榜单展示。</p>
              </div>
              <div className="rounded-[24px] bg-white p-4 shadow-[0_20px_40px_rgba(16,24,70,0.06)]">
                <p className="text-[12px] text-[#8A90A8]">已完成报告</p>
                <p className="mt-1 text-[28px] font-bold text-[#1E2235]">{data.profile.reports.toString().padStart(2, '0')}</p>
                <p className="mt-2 text-[12px] leading-5 text-[#69708A]">你的测试结论和成长建议会沉淀在个人中心，后续可反复回看。</p>
              </div>
            </div>

            {data.checkin.latestRecord ? (
              <SectionCard title="根据今日打卡推荐" extra={data.checkin.latestRecord.tag}>
                <div className="space-y-3">
                  <div className="rounded-[22px] border border-[#EEEAFE] bg-[#FAF8FF] p-4">
                    <p className="text-[12px] font-semibold text-[#7B61FF]">先看这篇</p>
                    {data.articles
                      .filter((article) => article.id === data.checkin.latestRecord?.recommendedArticleId)
                      .map((article) => (
                        <div key={article.id}>
                          <h3 className="mt-2 text-[14px] font-semibold text-[#1E2235]">{article.title}</h3>
                          <p className="mt-2 text-[12px] leading-5 text-[#69708A]">{article.summary}</p>
                          <p className="mt-2 text-[11px] text-[#8A90A8]">{article.category} · {article.readMinutes} 分钟</p>
                        </div>
                      ))}
                  </div>
                  <div className="rounded-[22px] bg-[#F7F8FD] p-4">
                    <p className="text-[12px] font-semibold text-[#1E2235]">为什么推荐给你</p>
                    <p className="mt-2 text-[12px] leading-5 text-[#69708A]">{data.checkin.latestRecord.summary}</p>
                    <p className="mt-2 text-[12px] leading-5 text-[#69708A]">{data.checkin.latestRecord.suggestion}</p>
                  </div>
                </div>
              </SectionCard>
            ) : null}

            <SectionCard title="推荐使用路径" extra="先测后学再实操">
              <div className="space-y-3">
                <div className="rounded-[22px] border border-[#EEEAFE] bg-[#FAF8FF] p-4">
                  <p className="text-[12px] font-semibold text-[#7B61FF]">第 1 步</p>
                  <h3 className="mt-2 text-[14px] font-semibold text-[#1E2235]">先完成摸鱼打卡</h3>
                  <p className="mt-2 text-[12px] leading-5 text-[#69708A]">先记录今天的状态和摸鱼倾向，再决定你今天更需要哪一类指南和模板。</p>
                </div>
                <div className="rounded-[22px] border border-[#FCE6C8] bg-[#FFF9F2] p-4">
                  <p className="text-[12px] font-semibold text-[#F39A2D]">第 2 步</p>
                  <h3 className="mt-2 text-[14px] font-semibold text-[#1E2235]">按今日问题看文章</h3>
                  <p className="mt-2 text-[12px] leading-5 text-[#69708A]">合同、沟通、效率、复盘分开看，每次只解决一个最痛的点，执行成本更低。</p>
                </div>
                <div className="rounded-[22px] border border-[#DFF2E6] bg-[#F5FBF7] p-4">
                  <p className="text-[12px] font-semibold text-[#3E9966]">第 3 步</p>
                  <h3 className="mt-2 text-[14px] font-semibold text-[#1E2235]">马上套模板和行动</h3>
                  <p className="mt-2 text-[12px] leading-5 text-[#69708A]">看完后直接导出清单、做一次复盘或套用模板，才能把输入变成沉淀。</p>
                </div>
              </div>
            </SectionCard>

            <SectionCard title="现在先看什么" extra="按目标选择">
              <div className="space-y-3">
                <div className="rounded-[22px] bg-[#F7F8FD] p-4">
                  <p className="text-[13px] font-semibold text-[#1E2235]">入职前后最适合看</p>
                  <p className="mt-2 text-[12px] leading-5 text-[#69708A]">优先看合同条款、劳动权益和需求留痕相关内容，能减少后续踩坑和扯皮。</p>
                </div>
                <div className="rounded-[22px] bg-[#F7F8FD] p-4">
                  <p className="text-[13px] font-semibold text-[#1E2235]">最近频繁返工最适合看</p>
                  <p className="mt-2 text-[12px] leading-5 text-[#69708A]">优先看沟通协作、流程留痕和周报模板，把任务边界、结果表达和同步方式先稳住。</p>
                </div>
                <div className="rounded-[22px] bg-[#F7F8FD] p-4">
                  <p className="text-[13px] font-semibold text-[#1E2235]">想提升含金量最适合看</p>
                  <p className="mt-2 text-[12px] leading-5 text-[#69708A]">优先看岗位技能、效率方法和周报模板，让你的输出逐步变成可复用能力。</p>
                </div>
              </div>
            </SectionCard>

            <SectionCard title="分类速览" extra="按问题找内容">
              <div className="flex flex-wrap gap-2">
                {[...new Set(data.articles.map((article) => article.category))].map((category) => (
                  <Pill key={category}>{category}</Pill>
                ))}
                <Pill tone="warning">模板实操</Pill>
                <Pill tone="warning">行动建议</Pill>
              </div>
            </SectionCard>

            <SectionCard title="本周成长路线" extra="建议按顺序完成">
              <div className="space-y-3">
                {data.articles.slice(0, 3).map((article, index) => (
                  <div key={article.id} className="rounded-[22px] bg-[#F7F8FD] p-4">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#7B61FF] text-[12px] font-semibold text-white">
                        {index + 1}
                      </span>
                      <span className="text-[11px] text-[#8A90A8]">{article.readMinutes} 分钟</span>
                    </div>
                    <h3 className="mt-3 text-[14px] font-semibold text-[#1E2235]">{article.title}</h3>
                    <p className="mt-2 text-[12px] leading-5 text-[#69708A]">{article.summary}</p>
                  </div>
                ))}
              </div>
            </SectionCard>

            <SectionCard title="精选打工指南" extra="高频必看">
              <div className="space-y-3">
                {data.articles.map((article) => (
                  <ArticleRow key={article.id} {...article} />
                ))}
              </div>
            </SectionCard>

            <SectionCard title="模板与行动工具" extra="支持导出/收藏">
              <div className="space-y-3">
                {data.tools.map((tool) => (
                  <ToolCard key={tool.id} {...tool} />
                ))}
              </div>
            </SectionCard>

            <SectionCard title="使用建议" extra="更容易坚持">
              <div className="space-y-3">
                <div className="rounded-[22px] bg-[#F7F8FD] p-4">
                  <p className="text-[13px] font-semibold text-[#1E2235]">1. 先打卡后学</p>
                  <p className="mt-2 text-[12px] leading-5 text-[#69708A]">先完成摸鱼打卡，再按结果去看对应主题的打工指南内容，命中率会更高。</p>
                </div>
                <div className="rounded-[22px] bg-[#F7F8FD] p-4">
                  <p className="text-[13px] font-semibold text-[#1E2235]">2. 学完立刻套模板</p>
                  <p className="mt-2 text-[12px] leading-5 text-[#69708A]">合同检查、复盘模板和留痕话术最好与文章一起使用，避免只看不做。</p>
                </div>
                <div className="rounded-[22px] bg-[#F7F8FD] p-4">
                  <p className="text-[13px] font-semibold text-[#1E2235]">3. 再去做趣味测试补充表达</p>
                  <p className="mt-2 text-[12px] leading-5 text-[#69708A]">如果今天的状态特别明显，再去做一个对应测试，会更适合生成可分享的结果表达。</p>
                </div>
              </div>
            </SectionCard>
          </>
        ) : null}
      </div>

      <div className="mt-4 flex gap-2">
        <Pill>可导出</Pill>
        <Pill tone="warning">可收藏</Pill>
        <Pill>先测后学</Pill>
      </div>
    </PhoneFrame>
  )
}
