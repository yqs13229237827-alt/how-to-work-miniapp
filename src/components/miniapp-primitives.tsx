import { ArrowRight, BookOpenText, BriefcaseBusiness, CalendarCheck2, ChevronRight, Heart, Medal, MessageCircle, ShieldAlert, Sparkles, Star, Trophy, Wrench } from 'lucide-react'
import { Link } from 'react-router-dom'
import { cn } from '@/lib/utils'

const iconMap = {
  sparkles: Sparkles,
  shield: ShieldAlert,
  medal: Medal,
  tools: Wrench,
  checkin: CalendarCheck2,
  guide: BookOpenText,
  knowledge: BookOpenText,
  level: BriefcaseBusiness,
  community: MessageCircle,
  ranking: Trophy,
} as const

type SectionCardProps = {
  title?: string
  extra?: string
  children: React.ReactNode
  className?: string
}

export function SectionCard({ title, extra, children, className }: SectionCardProps) {
  return (
    <section className={cn('rounded-[28px] bg-white p-4 shadow-[0_20px_40px_rgba(16,24,70,0.06)]', className)}>
      {title ? (
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-[15px] font-semibold text-[#1E2235]">{title}</h3>
          {extra ? <span className="text-[12px] text-[#8A90A8]">{extra}</span> : null}
        </div>
      ) : null}
      {children}
    </section>
  )
}

export function Pill({ children, tone = 'light' }: { children: React.ReactNode; tone?: 'light' | 'dark' | 'warning' }) {
  const tones = {
    light: 'bg-[#EDE8FF] text-[#6D56F5]',
    dark: 'bg-white/10 text-white',
    warning: 'bg-[#FFF1DE] text-[#F39A2D]',
  }

  return <span className={cn('inline-flex rounded-full px-3 py-1 text-[11px] font-semibold', tones[tone])}>{children}</span>
}

export function PrimaryLink({ to, children, inverted = false }: { to: string; children: React.ReactNode; inverted?: boolean }) {
  return (
    <Link
      to={to}
      className={cn(
        'inline-flex items-center justify-center rounded-full px-4 py-2 text-[12px] font-semibold transition-transform hover:scale-[0.98]',
        inverted ? 'border border-white/30 bg-white text-[#6D56F5]' : 'bg-gradient-to-r from-[#7B61FF] to-[#8F79FF] text-white shadow-[0_14px_28px_rgba(123,97,255,0.28)]',
      )}
    >
      {children}
    </Link>
  )
}

export function QuickActionGrid({ items }: { items: ReadonlyArray<{ key: string; title: string; subtitle: string; iconKey: keyof typeof iconMap; link: string; accent: string }> }) {
  return (
    <div className="grid grid-cols-4 gap-3">
      {items.map((item) => {
        const Icon = iconMap[item.iconKey]

        return (
          <Link key={item.key} to={item.link} className="space-y-2 text-center">
            <div className={cn('mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br text-white shadow-lg', item.accent)}>
              <Icon className="h-5 w-5" />
            </div>
            <div>
              <p className="text-[12px] font-semibold text-[#1E2235]">{item.title}</p>
              <p className="mt-1 text-[10px] text-[#8A90A8]">{item.subtitle}</p>
            </div>
          </Link>
        )
      })}
    </div>
  )
}

export function TestListCard({ title, subtitle, participants, emoji, to }: { title: string; subtitle: string; participants: number; emoji: string; to: string }) {
  return (
    <Link to={to} className="flex items-center gap-3 rounded-[24px] border border-[#ECEEFA] bg-white p-3 shadow-[0_18px_36px_rgba(16,24,70,0.06)]">
      <div className="flex h-16 w-16 items-center justify-center rounded-[20px] bg-[#F1EEFF] text-4xl">{emoji}</div>
      <div className="flex-1">
        <h3 className="text-[14px] font-semibold text-[#1E2235]">{title}</h3>
        <p className="mt-1 text-[11px] leading-5 text-[#8A90A8]">{subtitle}</p>
        <p className="mt-1 text-[10px] text-[#AFB4C9]">已有 {participants.toLocaleString()} 人参与</p>
      </div>
      <div className="inline-flex rounded-full bg-[#7B61FF] px-3 py-2 text-[11px] font-semibold text-white">立即测试</div>
    </Link>
  )
}

export function QuestionOptionCard({ label, text, emoji, selected, onClick }: { label: string; text: string; emoji: string; selected: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        'flex w-full items-center gap-3 rounded-[22px] border p-4 text-left transition-all',
        selected ? 'border-[#7B61FF] bg-[#F3F0FF] shadow-[0_16px_30px_rgba(123,97,255,0.15)]' : 'border-[#E8EAF6] bg-white',
      )}
    >
      <div className="text-[13px] font-semibold text-[#1E2235]">{label}</div>
      <div className="flex-1 text-[13px] text-[#434862]">{text}</div>
      <div className="text-3xl">{emoji}</div>
    </button>
  )
}

export function RadarChart({ metrics }: { metrics: Array<{ label: string; value: number }> }) {
  const size = 180
  const center = size / 2
  const radius = 62
  const angleStep = (Math.PI * 2) / metrics.length
  const polygon = metrics
    .map((metric, index) => {
      const angle = angleStep * index - Math.PI / 2
      const currentRadius = (metric.value / 100) * radius
      const x = center + Math.cos(angle) * currentRadius
      const y = center + Math.sin(angle) * currentRadius
      return `${x},${y}`
    })
    .join(' ')

  return (
    <div className="grid grid-cols-[1fr_180px] items-center gap-3">
      <div className="space-y-3">
        {metrics.map((metric) => (
          <div key={metric.label} className="flex items-center justify-between text-[11px] text-[#6E758F]">
            <span>{metric.label}</span>
            <span className="font-semibold text-[#1E2235]">{metric.value}</span>
          </div>
        ))}
      </div>
      <svg viewBox={`0 0 ${size} ${size}`} className="h-[180px] w-[180px]">
        {[1, 2, 3, 4].map((ring) => (
          <circle key={ring} cx={center} cy={center} r={(radius / 4) * ring} fill="none" stroke="#E7E8F7" />
        ))}
        {metrics.map((metric, index) => {
          const angle = angleStep * index - Math.PI / 2
          const x = center + Math.cos(angle) * radius
          const y = center + Math.sin(angle) * radius
          return <line key={metric.label} x1={center} y1={center} x2={x} y2={y} stroke="#E7E8F7" />
        })}
        <polygon points={polygon} fill="rgba(123,97,255,0.22)" stroke="#7B61FF" strokeWidth="2" />
        {metrics.map((metric, index) => {
          const angle = angleStep * index - Math.PI / 2
          const currentRadius = (metric.value / 100) * radius
          const x = center + Math.cos(angle) * currentRadius
          const y = center + Math.sin(angle) * currentRadius
          return <circle key={`${metric.label}-point`} cx={x} cy={y} r="4" fill="#7B61FF" />
        })}
      </svg>
    </div>
  )
}

export function GaugeChart({ value }: { value: number }) {
  const angle = -90 + (value / 100) * 180

  return (
    <div className="rounded-[28px] bg-white p-4 shadow-[0_18px_36px_rgba(16,24,70,0.06)]">
      <div className="relative mx-auto h-28 w-56 overflow-hidden">
        <div className="absolute inset-x-0 bottom-0 mx-auto h-56 w-56 rounded-full bg-[conic-gradient(from_180deg_at_50%_50%,#62D394_0deg,#F5A623_120deg,#FF8A65_180deg,#E8EBF6_180deg)]" />
        <div className="absolute inset-x-0 bottom-0 mx-auto h-44 w-44 rounded-full bg-white" />
        <div className="absolute left-1/2 top-[58%] h-16 w-1 -translate-x-1/2 -translate-y-full rounded-full bg-[#1E2235]" style={{ transform: `translateX(-50%) rotate(${angle}deg)`, transformOrigin: 'bottom center' }} />
        <div className="absolute left-1/2 top-[58%] h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#7B61FF]" />
        <div className="absolute inset-x-0 bottom-2 text-center">
          <p className="text-[30px] font-bold text-[#1E2235]">{value}</p>
          <p className="text-[11px] text-[#8A90A8]">风险分</p>
        </div>
      </div>
    </div>
  )
}

export function DetailRow({ title, level, description, suggestion }: { title: string; level: string; description: string; suggestion: string }) {
  return (
    <div className="rounded-[22px] bg-white p-4 shadow-[0_18px_36px_rgba(16,24,70,0.06)]">
      <div className="mb-2 flex items-center justify-between">
        <h3 className="text-[14px] font-semibold text-[#1E2235]">{title}</h3>
        <Pill tone={level === '良好' ? 'light' : 'warning'}>{level}</Pill>
      </div>
      <p className="text-[12px] leading-5 text-[#69708A]">{description}</p>
      <p className="mt-2 rounded-2xl bg-[#F8F8FD] px-3 py-2 text-[12px] leading-5 text-[#1E2235]">{suggestion}</p>
    </div>
  )
}

export function PostCard({ author, title, content, likes, comments, favorites, topic, cover, liked, onToggleLike }: { author: string; title: string; content: string; likes: number; comments: number; favorites: number; topic: string; cover: string; liked: boolean; onToggleLike: () => void }) {
  return (
    <div className="rounded-[26px] bg-white p-4 shadow-[0_18px_36px_rgba(16,24,70,0.06)]">
      <div className="mb-3 flex items-center justify-between">
        <div>
          <p className="text-[13px] font-semibold text-[#1E2235]">{author}</p>
          <p className="text-[11px] text-[#7D849E]">{topic}</p>
        </div>
        <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#F1EEFF] text-2xl">{cover}</div>
      </div>
      <h3 className="text-[14px] font-semibold text-[#1E2235]">{title}</h3>
      <p className="mt-2 text-[12px] leading-5 text-[#69708A]">{content}</p>
      <div className="mt-4 flex items-center justify-between text-[11px] text-[#8A90A8]">
        <button type="button" onClick={onToggleLike} className={cn('inline-flex items-center gap-1.5', liked && 'text-[#7B61FF]')}>
          <Heart className={cn('h-3.5 w-3.5', liked && 'fill-current')} /> {likes}
        </button>
        <span className="inline-flex items-center gap-1.5"><MessageCircle className="h-3.5 w-3.5" /> {comments}</span>
        <span className="inline-flex items-center gap-1.5"><Star className="h-3.5 w-3.5" /> {favorites}</span>
      </div>
    </div>
  )
}

export function RankingList({ items }: { items: ReadonlyArray<{ id: string; name: string; score: number; badge: string }> }) {
  return (
    <div className="space-y-3">
      {items.map((item, index) => (
        <div key={item.id} className="flex items-center gap-3 rounded-[22px] bg-white p-3 shadow-[0_18px_36px_rgba(16,24,70,0.06)]">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#F1EEFF] text-[14px] font-bold text-[#7B61FF]">{index + 1}</div>
          <div className="flex-1">
            <p className="text-[13px] font-semibold text-[#1E2235]">{item.name}</p>
            <p className="text-[11px] text-[#7D849E]">{item.badge}</p>
          </div>
          <div className="text-right">
            <p className="text-[14px] font-bold text-[#1E2235]">{item.score}</p>
            <p className="text-[10px] text-[#7D849E]">积分</p>
          </div>
        </div>
      ))}
    </div>
  )
}

export function RowLink({ title, subtitle, onClick }: { title: string; subtitle: string; onClick?: () => void }) {
  return (
    <button type="button" onClick={onClick} className="flex w-full items-center justify-between rounded-[22px] bg-white px-4 py-3 text-left shadow-[0_18px_36px_rgba(16,24,70,0.06)]">
      <div>
        <p className="text-[13px] font-semibold text-[#1E2235]">{title}</p>
        <p className="mt-1 text-[11px] text-[#8A90A8]">{subtitle}</p>
      </div>
      <ChevronRight className="h-4 w-4 text-[#A0A7C0]" />
    </button>
  )
}

export function ArticleRow({ category, title, summary, readMinutes }: { category: string; title: string; summary: string; readMinutes: number }) {
  return (
    <div className="rounded-[22px] bg-white p-4 shadow-[0_18px_36px_rgba(16,24,70,0.06)]">
      <div className="mb-2 flex items-center justify-between">
        <Pill>{category}</Pill>
        <span className="text-[11px] text-[#8A90A8]">{readMinutes} 分钟</span>
      </div>
      <h3 className="text-[14px] font-semibold text-[#1E2235]">{title}</h3>
      <p className="mt-2 text-[12px] leading-5 text-[#69708A]">{summary}</p>
      <div className="mt-3 inline-flex items-center gap-1 text-[12px] font-semibold text-[#7B61FF]">
        继续阅读 <ArrowRight className="h-3.5 w-3.5" />
      </div>
    </div>
  )
}

export function ToolCard({ title, description, action, onAction }: { title: string; description: string; action: string; onAction?: () => void }) {
  return (
    <div className="rounded-[24px] bg-white p-4 shadow-[0_18px_36px_rgba(16,24,70,0.06)]">
      <div className="mb-3 flex items-center justify-between">
        <div className="flex h-11 w-11 items-center justify-center rounded-[18px] bg-[#EEF7FF] text-[#4D7DFF]">
          <BriefcaseBusiness className="h-5 w-5" />
        </div>
        <Pill tone="light">可收藏</Pill>
      </div>
      <h3 className="text-[14px] font-semibold text-[#1E2235]">{title}</h3>
      <p className="mt-2 text-[12px] leading-5 text-[#69708A]">{description}</p>
      <button type="button" onClick={onAction} className="mt-4 inline-flex items-center rounded-full bg-[#7B61FF] px-4 py-2 text-[12px] font-semibold text-white">
        {action}
      </button>
    </div>
  )
}
