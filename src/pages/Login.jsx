import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Building2, User, Zap, ArrowRight } from 'lucide-react'

export default function Login() {
  const [selected, setSelected] = useState(null)
  const navigate = useNavigate()

  const roles = [
    { id: 'team', icon: Building2, label: 'Goodlife Team', desc: 'Alle Talents, Deals & Performance im Überblick verwalten', path: '/team', color: 'emerald' },
    { id: 'creator', icon: User, label: 'Creator', desc: 'Deine persönlichen Trends, Ideen & Brand Deals einsehen', path: '/creator', color: 'purple' },
  ]

  return (
    <div className="min-h-screen bg-cream flex flex-col items-center justify-center p-4">
      {/* Logo */}
      <div className="flex items-center gap-2.5 mb-10">
        <div className="w-10 h-10 rounded-full bg-accent flex items-center justify-center">
          <Zap size={18} className="text-accent-dark" />
        </div>
        <div>
          <p className="text-base font-semibold leading-tight">Goodlife Creator OS</p>
          <p className="text-xs text-gray-400">Powered by Claude AI</p>
        </div>
      </div>

      <div className="bg-white border border-gray-100 rounded-2xl p-8 w-full max-w-md shadow-sm">
        <h1 className="text-xl font-semibold mb-1">Willkommen zurück</h1>
        <p className="text-sm text-gray-400 mb-6">Wähle deine Rolle um fortzufahren</p>

        <div className="space-y-3 mb-6">
          {roles.map((role) => {
            const Icon = role.icon
            const isSelected = selected === role.id
            return (
              <button
                key={role.id}
                onClick={() => setSelected(role.id)}
                className={`w-full text-left p-4 rounded-xl border-2 transition-all flex items-start gap-4 ${
                  isSelected
                    ? role.color === 'emerald'
                      ? 'border-accent bg-emerald-50/30'
                      : 'border-purple-400 bg-purple-50/30'
                    : 'border-gray-100 hover:border-gray-200 hover:bg-gray-50/50'
                }`}
              >
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${
                  role.color === 'emerald' ? 'bg-emerald-50 text-emerald-700' : 'bg-purple-50 text-purple-700'
                }`}>
                  <Icon size={20} />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium mb-0.5">{role.label}</p>
                  <p className="text-xs text-gray-400 leading-snug">{role.desc}</p>
                </div>
                <div className={`w-5 h-5 rounded-full border-2 flex-shrink-0 mt-0.5 flex items-center justify-center transition-all ${
                  isSelected
                    ? role.color === 'emerald' ? 'border-accent bg-accent' : 'border-purple-400 bg-purple-400'
                    : 'border-gray-200'
                }`}>
                  {isSelected && <div className="w-2 h-2 rounded-full bg-white" />}
                </div>
              </button>
            )
          })}
        </div>

        <button
          disabled={!selected}
          onClick={() => navigate(roles.find(r => r.id === selected)?.path)}
          className={`w-full py-3 rounded-xl text-sm font-semibold transition-all flex items-center justify-center gap-2 ${
            selected
              ? 'bg-accent text-accent-dark hover:opacity-90 cursor-pointer'
              : 'bg-gray-100 text-gray-400 cursor-not-allowed'
          }`}
        >
          {selected ? `${roles.find(r => r.id === selected)?.label} öffnen` : 'Rolle auswählen'}
          {selected && <ArrowRight size={15} />}
        </button>
      </div>

      <p className="text-xs text-gray-300 mt-6">Goodlife Management · Case Study 2026</p>
    </div>
  )
}
