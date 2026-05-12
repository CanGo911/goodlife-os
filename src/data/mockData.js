export const talents = [
  { id: 1, init: 'LB', name: 'Lena Braun', handle: '@lenabraun.fit', niche: 'Fitness · Pilates', er: '7.4%', tiktok: '280K', instagram: '145K', bg: 'bg-emerald-50', fg: 'text-emerald-800', color: '#1D9E75', deals: 3, ideas: 10 },
  { id: 2, init: 'MK', name: 'Marie Klein', handle: '@mariebeauty', niche: 'Beauty · Skincare', er: '6.9%', tiktok: '210K', instagram: '180K', bg: 'bg-purple-50', fg: 'text-purple-800', color: '#534AB7', deals: 2, ideas: 8 },
  { id: 3, init: 'JS', name: 'Jonas Schäfer', handle: '@jonaseat', niche: 'Food · Lifestyle', er: '5.8%', tiktok: '155K', instagram: '90K', bg: 'bg-teal-50', fg: 'text-teal-800', color: '#0D9488', deals: 1, ideas: 7 },
  { id: 4, init: 'SK', name: 'Sara Koch', handle: '@sarafashion', niche: 'Fashion · Style', er: '5.2%', tiktok: '320K', instagram: '210K', bg: 'bg-amber-50', fg: 'text-amber-800', color: '#BA7517', deals: 2, ideas: 6 },
  { id: 5, init: 'AW', name: 'Anna Weber', handle: '@annawellness', niche: 'Wellness · Mindset', er: '6.1%', tiktok: '98K', instagram: '75K', bg: 'bg-rose-50', fg: 'text-rose-800', color: '#E11D48', deals: 1, ideas: 5 },
]

export const trends = [
  { rank: '01', text: 'Reformer Pilates Challenge — 30 Tage Dokumentation', score: 98, hot: true, niche: 'Fitness', platform: 'TikTok' },
  { rank: '02', text: 'Anti-Diet-Culture Frühstücksroutine', score: 91, hot: false, niche: 'Fitness', platform: 'TikTok' },
  { rank: '03', text: 'GRWM Fitness vor 6 Uhr — Morning Routine', score: 87, hot: false, niche: 'Fitness', platform: 'Reels' },
  { rank: '04', text: 'Proteinreiche Snacks unter 5 Minuten', score: 82, hot: false, niche: 'Food', platform: 'TikTok' },
  { rank: '05', text: 'Wind-Down Routine — Stretching + Mindset', score: 76, hot: false, niche: 'Wellness', platform: 'Reels' },
  { rank: '06', text: 'Skincare Routine mit Under-€20-Produkten', score: 74, hot: false, niche: 'Beauty', platform: 'TikTok' },
  { rank: '07', text: 'Thrift Flip — Second Hand zu Highfashion', score: 71, hot: false, niche: 'Fashion', platform: 'TikTok' },
  { rank: '08', text: 'Meal Prep Sunday — 5 Tage gesund & schnell', score: 68, hot: false, niche: 'Food', platform: 'Reels' },
]

export const deals = [
  { id: 1, brand: 'Foodspring', talent: 'Lena Braun', desc: '30-Tage Protokoll · 4 TikToks + 2 Reels', status: 'Bestätigt', val: '€5.500', deadline: '01. Jun 2026', pill: 'bg-emerald-50 text-emerald-800' },
  { id: 2, brand: 'Studio Pilates International', talent: 'Lena Braun', desc: 'Launch Kampagne Wiesbaden', status: 'Verhandlung', val: '€7.000', deadline: '01. Aug 2026', pill: 'bg-amber-50 text-amber-800' },
  { id: 3, brand: 'Teveo', talent: 'Sara Koch', desc: 'Outfit Series · 3 Posts', status: 'Offen', val: '€3.200', deadline: 'Offen', pill: 'bg-blue-50 text-blue-800' },
  { id: 4, brand: 'Calm', talent: 'Marie Klein', desc: 'Wind-Down Series · 2 Reels', status: 'Verhandlung', val: '€2.800', deadline: '15. Jul 2026', pill: 'bg-amber-50 text-amber-800' },
  { id: 5, brand: 'HelloFresh', talent: 'Jonas Schäfer', desc: 'Meal Prep Serie · 4 Videos', status: 'Bestätigt', val: '€4.100', deadline: '01. Jun 2026', pill: 'bg-emerald-50 text-emerald-800' },
]

export const ideas = [
  { id: 1, text: '„Mein erstes Reformer-Erlebnis" — Studio Pilates Doku', format: 'TikTok', talent: 'Lena', hot: true },
  { id: 2, text: 'Protein-Snacks in 5 Min — echte Küche, kein Foodstyling', format: 'Reel', talent: 'Lena', hot: false },
  { id: 3, text: 'Was ich wirklich nach dem Training esse', format: 'TikTok', talent: 'Lena', hot: false },
  { id: 4, text: 'Morning Routine vor 6 Uhr — GRWM + Pilates', format: 'Serie', talent: 'Lena', hot: false },
  { id: 5, text: 'Wind-Down Routine mit Calm App — Stretching + Meditation', format: 'Reel', talent: 'Lena', hot: false },
  { id: 6, text: 'Under-€20 Skincare Routine — ehrlicher Test', format: 'TikTok', talent: 'Marie', hot: true },
  { id: 7, text: 'Get Ready With Me — Uni + Gym Look in einem', format: 'Reel', talent: 'Marie', hot: false },
  { id: 8, text: 'Thrift Flip Challenge — €10 Budget', format: 'TikTok', talent: 'Sara', hot: false },
  { id: 9, text: 'Meal Prep Sunday — 5 Tage gesund unter €30', format: 'Serie', talent: 'Jonas', hot: false },
  { id: 10, text: 'Morgenroutine für mentale Stärke', format: 'Reel', talent: 'Anna', hot: false },
]

export const performance = [
  { week: 'KW 17', er: 5.8, views: '1.2M', posts: 4 },
  { week: 'KW 18', er: 6.2, views: '1.8M', posts: 5 },
  { week: 'KW 19', er: 6.8, views: '2.1M', posts: 6 },
  { week: 'KW 20', er: 7.4, views: '2.6M', posts: 5 },
]
