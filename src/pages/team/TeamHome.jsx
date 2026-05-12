import Layout from '../../components/Layout'
import { MetricCard, Card, ScoreBadge, Avatar } from '../../components/UI'
import { talents, trends, deals, ideas } from '../../data/mockData'

export default function TeamHome() {
  return (
    <Layout role="team" topTitle="Guten Morgen, Team 👋" topSub="Montag, 11. Mai 2026 · Weekly Digest wurde heute versendet"
      topRight={<span className="text-xs bg-accent text-accent-dark font-semibold px-3 py-1.5 rounded-full">KW 20</span>}>

      <div className="grid grid-cols-4 gap-3 mb-5">
        <MetricCard label="Aktive Talents" value="8" sub="+1 diese Woche" subUp color="#1D9E75" />
        <MetricCard label="Offene Brand Deals" value="5" sub="2 in Verhandlung" color="#534AB7" />
        <MetricCard label="Content-Ideen KW 20" value="10" sub="AI-generiert heute" subUp color="#c8f065" />
        <MetricCard label="Ø Engagement Rate" value="6.8%" sub="+0.4% vs. Vorwoche" subUp color="#BA7517" />
      </div>

      <div className="grid grid-cols-2 gap-4 mb-4">
        <Card title="Top Talents diese Woche" action="Alle ansehen →">
          {talents.slice(0, 4).map((t) => (
            <div key={t.name} className="flex items-center gap-3 py-2 border-b border-gray-50 last:border-0">
              <Avatar init={t.init} bg={t.bg} fg={t.fg} size="sm" />
              <div className="flex-1 min-w-0">
                <p className="text-xs font-medium truncate">{t.name}</p>
                <p className="text-[10px] text-gray-400">{t.niche}</p>
              </div>
              <span className="text-xs font-semibold text-emerald-700">{t.er}</span>
            </div>
          ))}
        </Card>

        <Card title="Trend Radar — Fitness" badge="NEU">
          {trends.slice(0, 5).map((t) => (
            <div key={t.rank} className="flex items-center gap-2 py-2 border-b border-gray-50 last:border-0">
              <span className="text-[10px] font-semibold text-gray-400 w-5 flex-shrink-0">{t.rank}</span>
              <p className="text-xs flex-1 text-gray-700 leading-snug truncate">{t.text}</p>
              <ScoreBadge score={t.score} hot={t.hot} />
            </div>
          ))}
        </Card>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <Card title="Brand Deal Pipeline" action="+ Neuer Deal">
          {deals.slice(0, 4).map((d) => (
            <div key={d.id} className="flex items-center gap-2 py-2.5 border-b border-gray-50 last:border-0">
              <span className={`text-[9px] font-semibold px-2 py-0.5 rounded-full flex-shrink-0 ${d.pill}`}>{d.status}</span>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-medium truncate">{d.brand} × {d.talent.split(' ')[0]}</p>
                <p className="text-[10px] text-gray-400 truncate">{d.desc}</p>
              </div>
              <span className="text-xs font-semibold flex-shrink-0">{d.val}</span>
            </div>
          ))}
        </Card>

        <Card title="KI Content-Ideen KW 20" action="Alle 10 →">
          {ideas.slice(0, 4).map((idea, i) => (
            <div key={idea.id} className="flex items-start gap-2 py-2.5 border-b border-gray-50 last:border-0">
              <div className={`w-5 h-5 rounded-full flex items-center justify-center text-[9px] font-semibold flex-shrink-0 mt-0.5 ${idea.hot ? 'bg-accent text-accent-dark' : 'bg-gray-100 text-gray-500'}`}>
                {i + 1}
              </div>
              <p className="text-xs flex-1 leading-snug text-gray-700">{idea.text}</p>
              <span className="text-[9px] bg-purple-50 text-purple-800 px-2 py-0.5 rounded-full font-semibold flex-shrink-0">{idea.talent}</span>
            </div>
          ))}
        </Card>
      </div>
    </Layout>
  )
}
