// Metric Card
export function MetricCard({ label, value, sub, subUp, color }) {
  return (
    <div className="bg-white border border-gray-100 rounded-xl p-4 relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-1 rounded-t-xl" style={{ background: color }} />
      <p className="text-xs text-gray-400 mt-1 mb-1">{label}</p>
      <p className="text-2xl font-semibold" style={{ color }}>{value}</p>
      <p className={`text-xs mt-1 ${subUp ? 'text-emerald-700 font-medium' : 'text-gray-400'}`}>{sub}</p>
    </div>
  )
}

// Card wrapper
export function Card({ title, action, onAction, badge, children }) {
  return (
    <div className="bg-white border border-gray-100 rounded-xl p-4">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-medium">{title}</h3>
        {badge && <span className="text-[10px] bg-accent text-accent-dark px-2 py-0.5 rounded-full font-semibold">{badge}</span>}
        {action && <button onClick={onAction} className="text-xs text-gray-400 hover:text-gray-600 transition-colors">{action}</button>}
      </div>
      {children}
    </div>
  )
}

// Status pill
export function Pill({ label, className }) {
  return <span className={`text-[9px] font-semibold px-2 py-0.5 rounded-full ${className}`}>{label}</span>
}

// Page header
export function PageHeader({ title, sub, children }) {
  return (
    <div className="flex items-center justify-between mb-6">
      <div>
        <h1 className="text-lg font-semibold">{title}</h1>
        {sub && <p className="text-xs text-gray-400 mt-0.5">{sub}</p>}
      </div>
      {children}
    </div>
  )
}

// Score badge
export function ScoreBadge({ score, hot }) {
  return (
    <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full flex-shrink-0 ${hot ? 'bg-accent text-accent-dark' : 'bg-emerald-50 text-emerald-800'}`}>
      {score}{hot ? ' 🔥' : ''}
    </span>
  )
}

// Avatar
export function Avatar({ init, bg, fg, size = 'md' }) {
  const s = size === 'sm' ? 'w-7 h-7 text-[10px]' : size === 'lg' ? 'w-12 h-12 text-base' : 'w-9 h-9 text-xs'
  return (
    <div className={`${s} ${bg} ${fg} rounded-full flex items-center justify-center font-semibold flex-shrink-0`}>
      {init}
    </div>
  )
}

// Empty state
export function EmptyState({ icon, text }) {
  return (
    <div className="flex flex-col items-center justify-center py-12 text-center">
      <div className="text-4xl mb-3">{icon}</div>
      <p className="text-sm text-gray-400">{text}</p>
    </div>
  )
}
