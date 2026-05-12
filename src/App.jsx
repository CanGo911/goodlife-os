import { Routes, Route, Navigate } from 'react-router-dom'
import Login from './pages/Login'
import TeamHome from './pages/team/TeamHome'
import { TeamTalents, TeamTrends, TeamDeals, TeamOutreach, TeamIdeas, TeamPerformance } from './pages/team/TeamPages'
import CreatorHome from './pages/creator/CreatorHome'
import { CreatorTrends, CreatorIdeas, CreatorCalendar, CreatorDeals, CreatorPerformance } from './pages/creator/CreatorPages'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />

      {/* Team routes */}
      <Route path="/team" element={<TeamHome />} />
      <Route path="/team/talents" element={<TeamTalents />} />
      <Route path="/team/trends" element={<TeamTrends />} />
      <Route path="/team/deals" element={<TeamDeals />} />
      <Route path="/team/outreach" element={<TeamOutreach />} />
      <Route path="/team/ideas" element={<TeamIdeas />} />
      <Route path="/team/performance" element={<TeamPerformance />} />

      {/* Creator routes */}
      <Route path="/creator" element={<CreatorHome />} />
      <Route path="/creator/trends" element={<CreatorTrends />} />
      <Route path="/creator/ideas" element={<CreatorIdeas />} />
      <Route path="/creator/calendar" element={<CreatorCalendar />} />
      <Route path="/creator/deals" element={<CreatorDeals />} />
      <Route path="/creator/performance" element={<CreatorPerformance />} />

      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  )
}
