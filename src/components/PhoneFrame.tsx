import { BatteryFull, CalendarCheck2, House, ListChecks, SignalHigh, UserRound, Wifi } from 'lucide-react'
import { NavLink, useLocation } from 'react-router-dom'
import { cn } from '@/lib/utils'

type PhoneFrameProps = {
  children: React.ReactNode
  showTabBar?: boolean
  dark?: boolean
}

const tabs = [
  { to: '/', label: '首页', icon: House },
  { to: '/checkin', label: '摸鱼打卡', icon: CalendarCheck2 },
  { to: '/tests', label: '趣味测试', icon: ListChecks },
  { to: '/profile', label: '我的', icon: UserRound },
]

export default function PhoneFrame({ children, showTabBar = true, dark = false }: PhoneFrameProps) {
  const location = useLocation()

  return (
    <div className="relative mx-auto h-[844px] w-[390px] overflow-hidden rounded-[40px] border border-white/20 bg-white shadow-[0_40px_120px_rgba(14,23,71,0.28)]">
      <div className={cn('flex h-full flex-col', dark ? 'bg-[#0D1B59]' : 'bg-[#F5F6FB]')}>
        <div className={cn('flex items-center justify-between px-6 pb-3 pt-4 text-[11px] font-semibold', dark ? 'text-white' : 'text-[#1E2235]')}>
          <span>9:41</span>
          <div className="flex items-center gap-1.5">
            <SignalHigh className="h-3.5 w-3.5" />
            <Wifi className="h-3.5 w-3.5" />
            <BatteryFull className="h-3.5 w-3.5" />
          </div>
        </div>
        <div className={cn('relative flex-1 overflow-y-auto px-4 pb-6', showTabBar && 'pb-28')}>
          {children}
        </div>
        {showTabBar ? (
          <div className="absolute bottom-0 left-0 right-0 border-t border-[#E9EAF3] bg-white/95 px-6 pb-8 pt-3 backdrop-blur">
            <div className="grid grid-cols-4 gap-2">
              {tabs.map((tab) => {
                const isActive = tab.to === '/' ? location.pathname === '/' : location.pathname.startsWith(tab.to)
                const Icon = tab.icon

                return (
                  <NavLink
                    key={tab.to}
                    to={tab.to}
                    className="flex flex-col items-center gap-1 rounded-2xl py-1.5"
                  >
                    <Icon className={cn('h-4.5 w-4.5', isActive ? 'text-[#7B61FF]' : 'text-[#9EA4BC]')} />
                    <span className={cn('text-[11px] font-medium', isActive ? 'text-[#7B61FF]' : 'text-[#9EA4BC]')}>
                      {tab.label}
                    </span>
                  </NavLink>
                )
              })}
            </div>
          </div>
        ) : null}
      </div>
    </div>
  )
}
