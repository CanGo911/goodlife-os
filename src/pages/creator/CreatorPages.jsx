import Layout from '../../components/Layout'
import { Card, ScoreBadge, PageHeader } from '../../components/UI'
import { trends, deals, ideas, performance } from '../../data/mockData'

// ── CREATOR TRENDS ────────────────────────────────────────
export function CreatorTrends() {
  const myTrends = trends.filter(t => t.niche === 'Fitness' || t.niche === 'Wellness')
  return (
    <Layout role="creator" topTitle="Meine Trends" topSub="Fitness & Pilates · Täglich aktualisiert">
      <PageHeader title="Dein Trend Radar" sub="Speziell für deine Nische — Fitness & Pilates">
        <span className="text-[10px] bg-accent text-accent-dark px-3 py-1.5 rounded-full font-semibold">Heute generiert</span>
      </PageHeader>

      <div className="grid grid-cols-3 gap-3 mb-5">
        <div className="bg-emerald-50 rounded-xl p-4">
          <p className="text-xs text-emerald-700 mb-1">Top Score heute</p>
          <p className="text-2xl font-semibold text-emerald-800">98</p>
          <p className="text-xs text-emerald-600 mt-1">Pilates Challenge 🔥</p>
        </div>
        <div className="bg-purple-50 rounded-xl p-4">
          <p className="text-xs text-purple-700 mb-1">Trends für dich</p>
          <p className="text-2xl font-semibold text-purple-800">{myTrends.length}</p>
          <p className="text-xs text-purple-600 mt-1">In deiner Nische</p>
        </div>
        <div className="bg-accent/20 rounded-xl p-4">
          <p className="text-xs text-accent-dark mb-1">Empfehlung</p>
          <p className="text-sm font-semibold text-accent-dark">Jetzt posten!</p>
          <p className="text-xs text-gray-600 mt-1">Pilates Trend auf Hoch</p>
        </div>
      </div>

      <div className="bg-white border border-gray-100 rounded-xl overflow-hidden">
        {myTrends.map((t, i) => (
          <div key={t.rank} className={`p-4 border-b border-gray-50 last:border-0 hover:bg-gray-50/50 transition-all ${i === 0 ? 'bg-emerald-50/30' : ''}`}>
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 bg-gray-100 rounded-full flex items-center justify-center text-[10px] font-semibold text-gray-500 flex-shrink-0 mt-0.5">
                {t.rank}
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-800 mb-1">{t.text}</p>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] bg-blue-50 text-blue-700 px-2 py-0.5 rounded-full">{t.platform}</span>
                  {i === 0 && <span className="text-[10px] bg-emerald-50 text-emerald-800 px-2 py-0.5 rounded-full font-semibold">Perfekt für dich</span>}
                </div>
              </div>
              <ScoreBadge score={t.score} hot={t.hot} />
            </div>
          </div>
        ))}
      </div>
    </Layout>
  )
}

// ── CREATOR IDEAS ─────────────────────────────────────────
export function CreatorIdeas() {
  const myIdeas = ideas.filter(i => i.talent === 'Lena')
  return (
    <Layout role="creator" topTitle="Content-Ideen" topSub="KW 20 · Speziell für dich generiert">
      <PageHeader title="Deine KI Content-Ideen" sub="Automatisch generiert auf Basis deiner Trends und Performance">
        <span className="text-[10px] bg-purple-50 text-purple-800 px-3 py-1.5 rounded-full font-semibold">Claude AI · {myIdeas.length} Ideen</span>
      </PageHeader>

      <div className="bg-white border border-gray-100 rounded-xl overflow-hidden">
        {myIdeas.map((idea, i) => (
          <div key={idea.id} className={`flex items-start gap-4 p-4 border-b border-gray-50 last:border-0 hover:bg-gray-50/50 transition-all ${idea.hot ? 'bg-accent/5' : ''}`}>
            <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-semibold flex-shrink-0 mt-0.5 ${idea.hot ? 'bg-accent text-accent-dark' : 'bg-gray-100 text-gray-500'}`}>
              {i + 1}
            </div>
            <div className="flex-1">
              <p className="text-sm text-gray-800 leading-snug mb-2">{idea.text}</p>
              <div className="flex items-center gap-2">
                <span className="text-[9px] bg-purple-50 text-purple-800 px-2 py-0.5 rounded-full font-semibold">{idea.format}</span>
                {idea.hot && <span className="text-[9px] bg-accent text-accent-dark px-2 py-0.5 rounded-full font-semibold">Top Empfehlung 🔥</span>}
              </div>
            </div>
            <button className="text-xs border border-gray-200 px-2.5 py-1 rounded-lg text-gray-500 hover:bg-gray-50 transition-all flex-shrink-0">
              Speichern
            </button>
          </div>
        ))}
      </div>
    </Layout>
  )
}

// ── CREATOR CALENDAR ──────────────────────────────────────
export function CreatorCalendar() {
  const days = ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So']
  const posts = [
    { day: 1, title: 'Pilates Challenge Day 1', format: 'TikTok', brand: null },
    { day: 3, title: 'Protein Snacks Video', format: 'Reel', brand: 'Foodspring' },
    { day: 5, title: 'Morning Routine GRWM', format: 'TikTok', brand: null },
    { day: 6, title: 'Wind-Down Routine', format: 'Reel', brand: null },
  ]
  return (
    <Layout role="creator" topTitle="Kalender" topSub="KW 20 · Dein Posting-Plan">
      <PageHeader title="Content Kalender" sub="Dein Posting-Plan für KW 20" />

      <div className="bg-white border border-gray-100 rounded-xl p-5 mb-4">
        <div className="grid grid-cols-7 gap-2 mb-3">
          {days.map((d) => (
            <div key={d} className="text-center">
              <p className="text-[10px] font-semibold text-gray-400 mb-2">{d}</p>
              <div className="aspect-square rounded-xl bg-gray-50 flex items-center justify-center text-xs text-gray-400 font-medium relative">
                {days.indexOf(d) + 11}
                {posts.find(p => p.day === days.indexOf(d) + 1) && (
                  <div className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-accent" />
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        {posts.map((p, i) => (
          <div key={i} className="bg-white border border-gray-100 rounded-xl p-4 flex items-center gap-4">
            <div className="w-10 h-10 bg-accent/10 rounded-xl flex items-center justify-center flex-shrink-0">
              <p className="text-xs font-semibold text-accent-dark">{days[p.day - 1]}</p>
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium">{p.title}</p>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-[9px] bg-purple-50 text-purple-800 px-2 py-0.5 rounded-full font-semibold">{p.format}</span>
                {p.brand && <span className="text-[9px] bg-emerald-50 text-emerald-800 px-2 py-0.5 rounded-full font-semibold">Brand: {p.brand}</span>}
              </div>
            </div>
            <span className="text-[9px] bg-accent text-accent-dark px-2 py-0.5 rounded-full font-semibold">Geplant</span>
          </div>
        ))}
      </div>
    </Layout>
  )
}

// ── CREATOR DEALS ─────────────────────────────────────────
export function CreatorDeals() {
  const myDeals = deals.filter(d => d.talent === 'Lena Braun')
  return (
    <Layout role="creator" topTitle="Brand Deals" topSub="Deine Kooperationen · Live-Status von Goodlife">
      <PageHeader title="Deine Brand Deals" sub="Verwaltet von Goodlife · Automatische Status-Updates" />

      <div className="grid grid-cols-3 gap-3 mb-5">
        <div className="bg-emerald-50 rounded-xl p-4">
          <p className="text-xs text-gray-500 mb-1">Bestätigt</p>
          <p className="text-2xl font-semibold text-emerald-700">1</p>
          <p className="text-xs text-gray-400 mt-1">€5.500</p>
        </div>
        <div className="bg-amber-50 rounded-xl p-4">
          <p className="text-xs text-gray-500 mb-1">Verhandlung</p>
          <p className="text-2xl font-semibold text-amber-700">1</p>
          <p className="text-xs text-gray-400 mt-1">€7.000</p>
        </div>
        <div className="bg-blue-50 rounded-xl p-4">
          <p className="text-xs text-gray-500 mb-1">Angefragt</p>
          <p className="text-2xl font-semibold text-blue-700">1</p>
          <p className="text-xs text-gray-400 mt-1">€3.200</p>
        </div>
      </div>

      <div className="space-y-3">
        {myDeals.map((d) => (
          <div key={d.id} className="bg-white border border-gray-100 rounded-xl p-5">
            <div className="flex items-start justify-between mb-3">
              <div>
                <h3 className="text-sm font-semibold">{d.brand}</h3>
                <p className="text-xs text-gray-400 mt-0.5">{d.desc}</p>
              </div>
              <span className={`text-[9px] font-semibold px-2 py-0.5 rounded-full ${d.pill}`}>{d.status}</span>
            </div>
            <div className="grid grid-cols-2 gap-3 pt-3 border-t border-gray-50">
              <div>
                <p className="text-[10px] text-gray-400 mb-0.5">Deal-Wert</p>
                <p className="text-sm font-semibold">{d.val}</p>
              </div>
              <div>
                <p className="text-[10px] text-gray-400 mb-0.5">Deadline</p>
                <p className="text-sm font-medium">{d.deadline}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Layout>
  )
}

// ── CREATOR PERFORMANCE ───────────────────────────────────
export function CreatorPerformance() {
  const maxEr = Math.max(...performance.map(p => p.er))
  return (
    <Layout role="creator" topTitle="Performance" topSub="Deine Analytics der letzten 4 Wochen">
      <PageHeader title="Deine Performance" sub="TikTok + Instagram kombiniert · KW 17–20" />

      <div className="grid grid-cols-4 gap-3 mb-5">
        {performance.map((p) => (
          <div key={p.week} className="bg-white border border-gray-100 rounded-xl p-4">
            <p className="text-xs text-gray-400 mb-1">{p.week}</p>
            <p className="text-2xl font-semibold text-emerald-700">{p.er}%</p>
            <p className="text-xs text-gray-400 mt-1">{p.views} · {p.posts} Posts</p>
          </div>
        ))}
      </div>

      <div className="bg-white border border-gray-100 rounded-xl p-6 mb-4">
        <h3 className="text-sm font-medium mb-4">Engagement Rate Entwicklung</h3>
        <div className="flex items-end gap-4 h-32">
          {performance.map((p) => {
            const height = (p.er / maxEr) * 100
            const isLast = p.week === 'KW 20'
            return (
              <div key={p.week} className="flex-1 flex flex-col items-center gap-2">
                <p className="text-xs font-semibold" style={{ color: isLast ? '#1D9E75' : '#9CA3AF' }}>{p.er}%</p>
                <div className="w-full rounded-t-lg" style={{ height: `${height}%`, background: isLast ? '#c8f065' : '#E5E7EB', minHeight: '8px' }} />
                <p className="text-[10px] text-gray-400">{p.week}</p>
              </div>
            )
          })}
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3">
        {[
          { label: 'Saves Rate', val: '4.2×', sub: 'vs. Nischen-Ø', color: 'text-purple-700', bg: 'bg-purple-50' },
          { label: 'Ø Reichweite', val: '52K', sub: 'pro Post', color: 'text-emerald-700', bg: 'bg-emerald-50' },
          { label: 'Kommentare', val: '+38%', sub: 'diese Woche', color: 'text-blue-700', bg: 'bg-blue-50' },
        ].map((s) => (
          <div key={s.label} className={`${s.bg} rounded-xl p-4`}>
            <p className="text-xs text-gray-500 mb-1">{s.label}</p>
            <p className={`text-2xl font-semibold ${s.color}`}>{s.val}</p>
            <p className="text-xs text-gray-400 mt-1">{s.sub}</p>
          </div>
        ))}
      </div>
    </Layout>
  )
}
