import Layout from '../../components/Layout'
import { Card, ScoreBadge, Avatar, PageHeader } from '../../components/UI'
import { talents, trends, deals, ideas, performance } from '../../data/mockData'

// ── TALENTS PAGE ──────────────────────────────────────────
export function TeamTalents() {
  return (
    <Layout role="team" topTitle="Alle Talents" topSub="8 aktive Creator im Roster">
      <PageHeader title="Talent Roster" sub="Alle Goodlife Talents auf einen Blick" />
      <div className="grid grid-cols-2 gap-4">
        {talents.map((t) => (
          <div key={t.id} className="bg-white border border-gray-100 rounded-xl p-5 hover:border-gray-200 transition-all">
            <div className="flex items-center gap-3 mb-4">
              <Avatar init={t.init} bg={t.bg} fg={t.fg} size="lg" />
              <div>
                <p className="text-sm font-semibold">{t.name}</p>
                <p className="text-xs text-gray-400">{t.handle}</p>
                <span className={`text-[9px] font-semibold px-2 py-0.5 rounded-full ${t.bg} ${t.fg}`}>{t.niche}</span>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-3 pt-3 border-t border-gray-50">
              <div>
                <p className="text-[10px] text-gray-400 mb-0.5">TikTok</p>
                <p className="text-sm font-semibold" style={{ color: t.color }}>{t.tiktok}</p>
              </div>
              <div>
                <p className="text-[10px] text-gray-400 mb-0.5">Instagram</p>
                <p className="text-sm font-semibold" style={{ color: t.color }}>{t.instagram}</p>
              </div>
              <div>
                <p className="text-[10px] text-gray-400 mb-0.5">Eng. Rate</p>
                <p className="text-sm font-semibold text-emerald-700">{t.er}</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2 mt-3">
              <div className="bg-gray-50 rounded-lg px-3 py-2">
                <p className="text-[10px] text-gray-400">Brand Deals</p>
                <p className="text-xs font-semibold">{t.deals} aktiv</p>
              </div>
              <div className="bg-gray-50 rounded-lg px-3 py-2">
                <p className="text-[10px] text-gray-400">Content-Ideen</p>
                <p className="text-xs font-semibold">{t.ideas} diese Woche</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Layout>
  )
}

// ── TREND RADAR PAGE ──────────────────────────────────────
export function TeamTrends() {
  const niches = ['Alle', 'Fitness', 'Beauty', 'Food', 'Fashion', 'Wellness']
  return (
    <Layout role="team" topTitle="Trend Radar" topSub="Täglich automatisch generiert · 11. Mai 2026">
      <PageHeader title="Trend Radar" sub="Top Trends quer über alle Nischen · KW 20">
        <span className="text-[10px] bg-accent text-accent-dark px-3 py-1.5 rounded-full font-semibold">Heute generiert</span>
      </PageHeader>

      <div className="flex gap-2 mb-4 flex-wrap">
        {niches.map((n) => (
          <button key={n} className={`text-xs px-3 py-1.5 rounded-full border transition-all ${n === 'Alle' ? 'bg-accent text-accent-dark border-accent font-semibold' : 'bg-white border-gray-200 text-gray-500 hover:border-gray-300'}`}>
            {n}
          </button>
        ))}
      </div>

      <div className="bg-white border border-gray-100 rounded-xl overflow-hidden">
        <div className="grid grid-cols-12 gap-4 px-4 py-2 border-b border-gray-50 bg-gray-50">
          <p className="col-span-1 text-[10px] font-semibold text-gray-400 uppercase">#</p>
          <p className="col-span-5 text-[10px] font-semibold text-gray-400 uppercase">Trend</p>
          <p className="col-span-2 text-[10px] font-semibold text-gray-400 uppercase">Nische</p>
          <p className="col-span-2 text-[10px] font-semibold text-gray-400 uppercase">Plattform</p>
          <p className="col-span-2 text-[10px] font-semibold text-gray-400 uppercase text-right">Score</p>
        </div>
        {trends.map((t, i) => (
          <div key={t.rank} className={`grid grid-cols-12 gap-4 px-4 py-3 border-b border-gray-50 last:border-0 hover:bg-gray-50/50 transition-all ${i === 0 ? 'bg-emerald-50/20' : ''}`}>
            <p className="col-span-1 text-xs font-semibold text-gray-400 self-center">{t.rank}</p>
            <div className="col-span-5 self-center">
              <p className="text-xs font-medium text-gray-800">{t.text}</p>
            </div>
            <div className="col-span-2 self-center">
              <span className="text-[10px] bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">{t.niche}</span>
            </div>
            <div className="col-span-2 self-center">
              <span className="text-[10px] bg-blue-50 text-blue-700 px-2 py-0.5 rounded-full">{t.platform}</span>
            </div>
            <div className="col-span-2 self-center flex justify-end">
              <ScoreBadge score={t.score} hot={t.hot} />
            </div>
          </div>
        ))}
      </div>
    </Layout>
  )
}

// ── BRAND DEALS PAGE ──────────────────────────────────────
export function TeamDeals() {
  return (
    <Layout role="team" topTitle="Brand Deals" topSub="5 aktive Deals · 2 in Verhandlung">
      <PageHeader title="Brand Deal Pipeline" sub="Alle Kooperationen im Überblick">
        <button className="text-xs bg-accent text-accent-dark font-semibold px-3 py-1.5 rounded-full hover:opacity-90 transition-all">
          + Neuer Deal
        </button>
      </PageHeader>

      <div className="grid grid-cols-3 gap-3 mb-5">
        {[
          { label: 'Bestätigt', count: 2, color: 'text-emerald-700', bg: 'bg-emerald-50' },
          { label: 'In Verhandlung', count: 2, color: 'text-amber-700', bg: 'bg-amber-50' },
          { label: 'Offen', count: 1, color: 'text-blue-700', bg: 'bg-blue-50' },
        ].map((s) => (
          <div key={s.label} className={`${s.bg} rounded-xl p-4`}>
            <p className="text-xs text-gray-500 mb-1">{s.label}</p>
            <p className={`text-2xl font-semibold ${s.color}`}>{s.count}</p>
          </div>
        ))}
      </div>

      <div className="bg-white border border-gray-100 rounded-xl overflow-hidden">
        <div className="grid grid-cols-12 gap-4 px-4 py-2 border-b border-gray-50 bg-gray-50">
          {['Status', 'Brand', 'Talent', 'Beschreibung', 'Deadline', 'Wert'].map((h, i) => (
            <p key={h} className={`${i === 0 ? 'col-span-2' : i === 3 ? 'col-span-3' : 'col-span-2'} text-[10px] font-semibold text-gray-400 uppercase`}>{h}</p>
          ))}
          <p className="col-span-1 text-[10px] font-semibold text-gray-400 uppercase text-right">Wert</p>
        </div>
        {deals.map((d) => (
          <div key={d.id} className="grid grid-cols-12 gap-4 px-4 py-3.5 border-b border-gray-50 last:border-0 hover:bg-gray-50/50 transition-all items-center">
            <div className="col-span-2">
              <span className={`text-[9px] font-semibold px-2 py-0.5 rounded-full ${d.pill}`}>{d.status}</span>
            </div>
            <p className="col-span-2 text-xs font-medium">{d.brand}</p>
            <p className="col-span-2 text-xs text-gray-600">{d.talent}</p>
            <p className="col-span-3 text-xs text-gray-500">{d.desc}</p>
            <p className="col-span-2 text-xs text-gray-500">{d.deadline}</p>
            <p className="col-span-1 text-xs font-semibold text-right">{d.val}</p>
          </div>
        ))}
      </div>
    </Layout>
  )
}

// ── OUTREACH PAGE ─────────────────────────────────────────
export function TeamOutreach() {
  const templates = [
    { brand: 'Foodspring', talent: 'Lena Braun', subject: 'Kampagnenidee für Foodspring × Lena Braun — 280K TikTok, 7.4% ER', status: 'Gesendet', date: '08. Mai 2026' },
    { brand: 'Studio Pilates', talent: 'Lena Braun', subject: 'Launch Partnerschaft — Studio Pilates × @lenabraun.fit', status: 'Ausstehend', date: '10. Mai 2026' },
    { brand: 'Teveo', talent: 'Sara Koch', subject: 'Kooperationsidee Teveo × Sara Koch — Fashion & Lifestyle', status: 'Entwurf', date: '11. Mai 2026' },
  ]
  return (
    <Layout role="team" topTitle="Outreach" topSub="Marken-Kontaktmanagement">
      <PageHeader title="Outreach Pipeline" sub="Alle Brand-Kontakte und E-Mail-Status">
        <button className="text-xs bg-accent text-accent-dark font-semibold px-3 py-1.5 rounded-full">+ Neue Outreach</button>
      </PageHeader>
      <div className="bg-white border border-gray-100 rounded-xl overflow-hidden">
        {templates.map((t, i) => (
          <div key={i} className="p-4 border-b border-gray-50 last:border-0 hover:bg-gray-50/50 transition-all">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className={`text-[9px] font-semibold px-2 py-0.5 rounded-full ${
                    t.status === 'Gesendet' ? 'bg-emerald-50 text-emerald-800' :
                    t.status === 'Ausstehend' ? 'bg-amber-50 text-amber-800' :
                    'bg-gray-100 text-gray-600'
                  }`}>{t.status}</span>
                  <span className="text-[10px] text-gray-400">{t.date}</span>
                </div>
                <p className="text-xs font-medium text-gray-800 mb-0.5">{t.subject}</p>
                <p className="text-[10px] text-gray-400">{t.brand} × {t.talent}</p>
              </div>
              <button className="text-xs border border-gray-200 px-2.5 py-1 rounded-lg text-gray-500 hover:bg-gray-50 transition-all flex-shrink-0">
                Bearbeiten
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 bg-gray-50 rounded-xl p-5">
        <h3 className="text-sm font-medium mb-3">Beispiel-Outreach Vorlage</h3>
        <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
          <div className="bg-gray-50 px-4 py-2.5 border-b border-gray-100">
            <p className="text-[10px] text-gray-500">An: <span className="text-gray-700">partnerships@foodspring.de</span></p>
            <p className="text-[10px] text-gray-500 mt-0.5">Betreff: <span className="text-gray-700 font-medium">Kampagnenidee für Foodspring × Lena Braun — 280K TikTok, 7.4% ER</span></p>
          </div>
          <div className="p-4">
            <p className="text-xs text-gray-700 leading-relaxed">
              Hallo [Name],<br /><br />
              ich bin [Name] vom Goodlife Management Team. Wir vertreten Lena Braun (@lenabraun.fit) — eine der authentischsten Fitness-Creator im DACH-Raum mit 280.000 TikTok-Followerinnen und einer Engagement Rate von 7,4%.<br /><br />
              Ich habe eine konkrete Kampagnenidee für Foodspring mitgebracht: <strong>„30-Tage Protokoll"</strong> — Lena dokumentiert einen echten Ernährungswechsel über einen Monat. 4 TikToks + 2 Reels + 1 Story-Serie.<br /><br />
              Hätten Sie in den nächsten zwei Wochen 15 Minuten für ein kurzes Gespräch?<br /><br />
              Beste Grüße,<br />[Name] — Goodlife Management
            </p>
          </div>
        </div>
      </div>
    </Layout>
  )
}

// ── IDEAS PAGE ────────────────────────────────────────────
export function TeamIdeas() {
  return (
    <Layout role="team" topTitle="Content-Ideen" topSub="KW 20 · AI-generiert via Claude API">
      <PageHeader title="KI Content-Ideen" sub="10 Ideen für diese Woche — automatisch generiert">
        <span className="text-[10px] bg-purple-50 text-purple-800 px-3 py-1.5 rounded-full font-semibold">Claude AI · KW 20</span>
      </PageHeader>
      <div className="bg-white border border-gray-100 rounded-xl overflow-hidden">
        {ideas.map((idea, i) => (
          <div key={idea.id} className="flex items-start gap-3 p-4 border-b border-gray-50 last:border-0 hover:bg-gray-50/50 transition-all">
            <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-semibold flex-shrink-0 mt-0.5 ${idea.hot ? 'bg-accent text-accent-dark' : 'bg-gray-100 text-gray-500'}`}>
              {i + 1}
            </div>
            <p className="text-sm flex-1 text-gray-700 leading-snug">{idea.text}</p>
            <div className="flex items-center gap-2 flex-shrink-0">
              <span className="text-[9px] bg-purple-50 text-purple-800 px-2 py-0.5 rounded-full font-semibold">{idea.format}</span>
              <span className="text-[9px] bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full font-semibold">{idea.talent}</span>
            </div>
          </div>
        ))}
      </div>
    </Layout>
  )
}

// ── PERFORMANCE PAGE ──────────────────────────────────────
export function TeamPerformance() {
  const maxEr = Math.max(...performance.map(p => p.er))
  return (
    <Layout role="team" topTitle="Performance" topSub="Cross-Talent Analytics · KW 17–20">
      <PageHeader title="Performance Overview" sub="Engagement Rate & Reichweite der letzten 4 Wochen" />

      <div className="grid grid-cols-4 gap-3 mb-5">
        {performance.map((p) => (
          <div key={p.week} className="bg-white border border-gray-100 rounded-xl p-4">
            <p className="text-xs text-gray-400 mb-1">{p.week}</p>
            <p className="text-2xl font-semibold text-emerald-700">{p.er}%</p>
            <p className="text-xs text-gray-400 mt-1">{p.views} Views · {p.posts} Posts</p>
          </div>
        ))}
      </div>

      <div className="bg-white border border-gray-100 rounded-xl p-6 mb-4">
        <h3 className="text-sm font-medium mb-4">Engagement Rate — KW 17 bis KW 20</h3>
        <div className="flex items-end gap-4 h-32">
          {performance.map((p) => {
            const height = (p.er / maxEr) * 100
            const isLast = p.week === 'KW 20'
            return (
              <div key={p.week} className="flex-1 flex flex-col items-center gap-2">
                <p className="text-xs font-semibold" style={{ color: isLast ? '#1D9E75' : '#9CA3AF' }}>{p.er}%</p>
                <div
                  className="w-full rounded-t-lg transition-all"
                  style={{
                    height: `${height}%`,
                    background: isLast ? '#c8f065' : '#E5E7EB',
                    minHeight: '8px'
                  }}
                />
                <p className="text-[10px] text-gray-400">{p.week}</p>
              </div>
            )
          })}
        </div>
      </div>

      <div className="bg-white border border-gray-100 rounded-xl p-5">
        <h3 className="text-sm font-medium mb-3">Top Performer KW 20</h3>
        {talents.map((t) => (
          <div key={t.id} className="flex items-center gap-3 py-2.5 border-b border-gray-50 last:border-0">
            <Avatar init={t.init} bg={t.bg} fg={t.fg} size="sm" />
            <p className="text-xs font-medium flex-1">{t.name}</p>
            <div className="w-32 bg-gray-100 rounded-full h-1.5 mr-3">
              <div className="h-1.5 rounded-full bg-accent" style={{ width: `${parseFloat(t.er) * 12}%` }} />
            </div>
            <p className="text-xs font-semibold text-emerald-700 w-10 text-right">{t.er}</p>
          </div>
        ))}
      </div>
    </Layout>
  )
}
