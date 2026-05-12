import { NavLink, useNavigate } from 'react-router-dom'
import {
  LayoutDashboard, Users, Radar, Briefcase, Lightbulb,
  Calendar, BarChart2, Mail, ArrowLeftRight, Zap, Bell
} from 'lucide-react'

const teamNav = [
  { section: 'Overview', items: [
    { icon: LayoutDashboard, label: 'Dashboard', to: '/team' },
    { icon: Users, label: 'Alle Talents', to: '/team/talents', badge: '8' },
    { icon: Radar, label: 'Trend Radar', to: '/team/trends', badge: '5' },
  ]},
  { section: 'Sales', items: [
    { icon: Briefcase, label: 'Brand Deals', to: '/team/deals' },
    { icon: Mail, label: 'Outreach', to: '/team/outreach' },
  ]},
  { section: 'Content', items: [
    { icon: Lightbulb, label: 'Content-Ideen', to: '/team/ideas', badge: '10' },
    { icon: BarChart2, label: 'Performance', to: '/team/performance' },
  ]},
]

const creatorNav = [
  { section: 'Mein Bereich', items: [
    { icon: LayoutDashboard, label: 'Dashboard', to: '/creator' },
    { icon: Radar, label: 'Meine Trends', to: '/creator/trends' },
    { icon: Lightbulb, label: 'Content-Ideen', to: '/creator/ideas', badge: '10' },
    { icon: Calendar, label: 'Kalender', to: '/creator/calendar' },
  ]},
  { section: 'Deals & Stats', items: [
    { icon: Briefcase, label: 'Brand Deals', to: '/creator/deals' },
    { icon: BarChart2, label: 'Performance', to: '/creator/performance' },
  ]},
]

export default function Layout({ role, topTitle, topSub, topRight, children }) {
  const navigate = useNavigate()
  const isTeam = role === 'team'
  const nav = isTeam ? teamNav : creatorNav

  return (
    <div className="flex h-screen overflow-hidden bg-cream">
      {/* Sidebar */}
      <aside className="w-56 bg-white border-r border-gray-100 flex flex-col h-screen sticky top-0 flex-shrink-0">
        {/* Logo */}
        <div className="p-4 border-b border-gray-100 flex items-center gap-2">
          <div className="w-7 h-7 rounded-full bg-accent flex items-center justify-center flex-shrink-0">
            <Zap size={13} className="text-accent-dark" />
          </div>
          <span className="text-sm font-semibold">Creator OS</span>
        </div>

        {/* Profile */}
        <div className="px-4 py-3 border-b border-gray-100">
          <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold mb-2 ${isTeam ? 'bg-accent text-accent-dark' : 'bg-purple-100 text-purple-800'}`}>
            {isTeam ? 'GL' : 'LB'}
          </div>
          <p className="text-xs font-medium">{isTeam ? 'Goodlife Team' : 'Lena Braun'}</p>
          <p className="text-[10px] text-gray-400 mt-0.5">{isTeam ? 'Admin · KW 20' : '@lenabraun.fit'}</p>
          <span className={`inline-block text-[9px] px-2 py-0.5 rounded-full mt-1.5 font-semibold ${isTeam ? 'bg-emerald-50 text-emerald-800' : 'bg-purple-50 text-purple-800'}`}>
            {isTeam ? 'Team Account' : 'Goodlife Talent'}
          </span>
        </div>

        {/* Nav */}
        <nav className="flex-1 py-2 overflow-y-auto scrollbar-hide">
          {nav.map((section) => (
            <div key={section.section} className="px-3 mb-3">
              <p className="text-[9px] font-semibold text-gray-400 uppercase tracking-wider px-2 mb-1">{section.section}</p>
              {section.items.map((item) => {
                const Icon = item.icon
                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.to === '/team' || item.to === '/creator'}
                    className={({ isActive }) =>
                      `flex items-center gap-2 px-2 py-1.5 rounded-lg text-xs mb-0.5 transition-all ${
                        isActive
                          ? 'bg-gray-100 text-gray-900 font-medium'
                          : 'text-gray-500 hover:bg-gray-50 hover:text-gray-700'
                      }`
                    }
                  >
                    <Icon size={14} />
                    <span className="flex-1">{item.label}</span>
                    {item.badge && (
                      <span className="text-[9px] bg-accent text-accent-dark font-semibold px-1.5 py-0.5 rounded-full">
                        {item.badge}
                      </span>
                    )}
                  </NavLink>
                )
              })}
            </div>
          ))}
        </nav>

        {/* Switch */}
        <div className="p-3 border-t border-gray-100">
          <button
            onClick={() => navigate('/')}
            className="w-full flex items-center gap-2 px-2 py-2 rounded-lg text-xs text-gray-500 hover:bg-gray-50 border border-gray-200 transition-all"
          >
            <ArrowLeftRight size={12} />
            Ansicht wechseln
          </button>
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Topbar */}
        <header className="bg-white border-b border-gray-100 px-6 py-3 flex items-center justify-between flex-shrink-0 sticky top-0 z-10">
          <div>
            <h2 className="text-sm font-semibold">{topTitle}</h2>
            {topSub && <p className="text-xs text-gray-400 mt-0.5">{topSub}</p>}
          </div>
          <div className="flex items-center gap-2">
            {topRight}
            <button className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-all">
              <Bell size={13} className="text-gray-500" />
            </button>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold ${isTeam ? 'bg-accent text-accent-dark' : 'bg-purple-100 text-purple-800'}`}>
              {isTeam ? 'GL' : 'LB'}
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 overflow-y-auto p-6">
          {children}
        </main>
      </div>
    </div>
  )
}
