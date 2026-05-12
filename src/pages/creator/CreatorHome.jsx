import Layout from '../../components/Layout'
import { MetricCard, Card, ScoreBadge } from '../../components/UI'
import { trends, deals, ideas, performance } from '../../data/mockData'

export default function CreatorHome() {
  return (
    <Layout role="creator" topTitle="Guten Morgen, Lena! 👋" topSub="Montag, 11. Mai 2026 · Dein Weekly Digest ist bereit"
      topRight={
        <button className="text-xs bg-accent text-accent-dark font-semibold px-3 py-1.5 rounded-full hover:opacity-90 transition-all">
          Digest lesen
        </button>
      }>

      <div className="grid grid-cols-4 gap-3 mb-5">
        <MetricCard label="TikTok Follower" value="280K" sub="+2.4K diese Woche" subUp color="#1D9E75" />
        <MetricCard label="Instagram Follower" value="145K" sub="+890 diese Woche" subUp color="#534AB7" />
        <MetricCard label="Engagement Rate" value="7.4%" sub="+0.8% vs. Vorwoche" subUp color="#c8f065" />
        <MetricCard label="Nächster Deal" value="€5.5K" sub="Foodspring · Jun 2026" color="#BA7517" />
      </div>

      <div className="grid grid-cols-2 gap-4 mb-4">
        <Card title="Deine Top Trends heute" badge="NEU">
          {trends.slice(0, 5).map((t) => (
            <div key={t.rank} className="flex items-center gap-2 py-2 border-b border-gray-50 last:border-0">
              <span className="text-[10px] font-semibold text-gray-400 w-5 flex-shrink-0">{t.rank}</span>
              <div className="flex-1 min-w-0">
                <p className="text-xs text-gray-700 leading-snug truncate">{t.text}</p>
                {t.hot && <p className="text-[9px] text-emerald-700 font-semibold mt-0.5">Perfekt für deine Nische</p>}
              </div>
              <ScoreBadge score={t.score} hot={t.hot} />
            </div>
          ))}
        </Card>

        <Card title="Deine Content-Ideen KW 20" action="Alle 10 →">
          {ideas.filter(i => i.talent === 'Lena').map((idea, i) => (
            <div key={idea.id} className="flex items-start gap-2 py-2.5 border-b border-gray-50 last:border-0">
              <div className={`w-5 h-5 rounded-full flex items-center justify-center text-[9px] font-semibold flex-shrink-0 mt-0.5 ${idea.hot ? 'bg-accent text-accent-dark' : 'bg-gray-100 text-gray-500'}`}>
                {i + 1}
              </div>
              <p className="text-xs flex-1 leading-snug text-gray-700">{idea.text}</p>
              <span className="text-[9px] bg-purple-50 text-purple-800 px-2 py-0.5 rounded-full font-semibold flex-shrink-0">{idea.format}</span>
            </div>
          ))}
        </Card>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <Card title="Deine Brand Deals" action="Details →">
          {deals.filter(d => d.talent === 'Lena Braun').map((d) => (
            <div key={d.id} className="flex items-center gap-2 py-2.5 border-b border-gray-50 last:border-0">
              <span className={`text-[9px] font-semibold px-2 py-0.5 rounded-full flex-shrink-0 ${d.pill}`}>{d.status}</span>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-medium truncate">{d.brand}</p>
                <p className="text-[10px] text-gray-400 truncate">{d.desc}</p>
              </div>
              <span className="text-xs font-semibold flex-shrink-0">{d.val}</span>
            </div>
          ))}
        </Card>

        <Card title="Deine Performance">
          {[
            { label: 'Saves Rate', val: '4.2×', color: 'text-purple-700' },
            { label: 'Ø Reichweite pro Post', val: '52K', color: 'text-emerald-700' },
            { label: 'Kommentare diese Woche', val: '+38%', color: 'text-emerald-700' },
            { label: 'Bester Post KW 20', val: '2.1M Views', color: 'text-gray-800' },
          ].map((p) => (
            <div key={p.label} className="flex items-center justify-between py-2.5 border-b border-gray-50 last:border-0">
              <p className="text-xs text-gray-600">{p.label}</p>
              <span className={`text-xs font-semibold ${p.color}`}>{p.val}</span>
            </div>
          ))}
        </Card>
      </div>
    </Layout>
  )
}
