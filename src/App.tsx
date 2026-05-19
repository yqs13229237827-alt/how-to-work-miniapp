import { CalendarCheck2, LayoutGrid, ListChecks, Medal, ShieldAlert, Sparkles, UserRound, UsersRound, Wrench } from 'lucide-react'
import { BrowserRouter as Router, NavLink, Outlet, Route, Routes, useLocation } from 'react-router-dom'
import Badge from '@/pages/Badge'
import Calendar from '@/pages/Calendar'
import Checkin from '@/pages/Checkin'
import Community from '@/pages/Community'
import FishResult from '@/pages/FishResult'
import HexzeJumpStandalone from '@/games/hexze-jump/HexzeJumpStandalone'
import Home from '@/pages/Home'
import Profile from '@/pages/Profile'
import ResultDetail from '@/pages/ResultDetail'
import RiskResult from '@/pages/RiskResult'
import TestRunner from '@/pages/TestRunner'
import Tests from '@/pages/Tests'
import Tools from '@/pages/Tools'

const screens = [
  { to: '/', label: '首页总览', icon: LayoutGrid },
  { to: '/checkin', label: '摸鱼打卡', icon: CalendarCheck2 },
  { to: '/calendar', label: '摸鱼日历', icon: CalendarCheck2 },
  { to: '/tests', label: '趣味测试', icon: ListChecks },
  { to: '/tests/fish-index', label: '趣味测试题', icon: Sparkles },
  { to: '/results/fish/fish-82', label: '摸鱼结果', icon: Sparkles },
  { to: '/results/risk/risk-62', label: '风险结果', icon: ShieldAlert },
  { to: '/results/risk-62/detail', label: '结果详情', icon: ListChecks },
  { to: '/badges/ace-worker', label: '工作勋章', icon: Medal },
  { to: '/tools', label: '打工指南', icon: Wrench },
  { to: '/community', label: '社区广场', icon: UsersRound },
  { to: '/profile', label: '个人中心', icon: UserRound },
]

function AppLayout() {
  const location = useLocation()

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,#F1EEFF_0%,#EEF2FF_36%,#E9ECF6_100%)] px-4 py-8 text-[#1E2235]">
      <div className="mx-auto flex max-w-[1420px] flex-col gap-8 xl:flex-row xl:items-start">
        <aside className="w-full rounded-[36px] bg-white/80 p-6 shadow-[0_24px_60px_rgba(20,28,82,0.10)] backdrop-blur xl:sticky xl:top-8 xl:w-[360px]">
          <p className="text-[12px] font-semibold uppercase tracking-[0.24em] text-[#7B61FF]">Web Coding Blueprint</p>
          <h1 className="mt-3 text-[32px] font-bold leading-tight">如何打好一份工</h1>
          <p className="mt-3 text-[14px] leading-7 text-[#69708A]">
            以微信小程序风格高保真还原参考图，重构为摸鱼打卡驱动、趣味测试拉新、打工指南承接和资产沉淀并行的完整链路。
          </p>

          <div className="mt-5 flex flex-wrap gap-2">
            <span className="rounded-full bg-[#F1EEFF] px-3 py-1 text-[11px] font-semibold text-[#6D56F5]">现代科技感</span>
            <span className="rounded-full bg-[#FFF1DE] px-3 py-1 text-[11px] font-semibold text-[#F39A2D]">裂变分享</span>
            <span className="rounded-full bg-[#EEF8EF] px-3 py-1 text-[11px] font-semibold text-[#3E9966]">指南留存</span>
          </div>

          <div className="mt-6 space-y-2">
            {screens.map((screen) => {
              const Icon = screen.icon
              const active = screen.to === '/' ? location.pathname === '/' : location.pathname.startsWith(screen.to)

              return (
                <NavLink
                  key={screen.to}
                  to={screen.to}
                  className={`flex items-center gap-3 rounded-[22px] px-4 py-3 text-[13px] font-medium transition ${
                    active ? 'bg-[#0F1C60] text-white shadow-[0_18px_36px_rgba(15,28,96,0.20)]' : 'bg-[#F7F8FD] text-[#434862] hover:bg-[#F1EEFF]'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {screen.label}
                </NavLink>
              )
            })}
          </div>
        </aside>

        <main className="flex-1">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/hexze-jump" element={<HexzeJumpStandalone />} />
        <Route element={<AppLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/checkin" element={<Checkin />} />
          <Route path="/calendar" element={<Calendar />} />
          <Route path="/tests" element={<Tests />} />
          <Route path="/tests/:testId" element={<TestRunner />} />
          <Route path="/results/fish/:resultId" element={<FishResult />} />
          <Route path="/results/risk/:resultId" element={<RiskResult />} />
          <Route path="/results/:resultId/detail" element={<ResultDetail />} />
          <Route path="/badges/:badgeId" element={<Badge />} />
          <Route path="/tools" element={<Tools />} />
          <Route path="/community" element={<Community />} />
          <Route path="/profile" element={<Profile />} />
        </Route>
      </Routes>
    </Router>
  )
}
