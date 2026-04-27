export default function StatCard({ title, value, subtitle, icon, color = 'brand' }) {
  const colors = {
    brand:  'from-brand-600/20  to-brand-900/10  border-brand-600/20  text-brand-400',
    orange: 'from-orange-600/20 to-orange-900/10 border-orange-600/20 text-orange-400',
    cyan:   'from-cyan-600/20   to-cyan-900/10   border-cyan-600/20   text-cyan-400',
    green:  'from-green-600/20  to-green-900/10  border-green-600/20  text-green-400',
    pink:   'from-pink-600/20   to-pink-900/10   border-pink-600/20   text-pink-400',
  }
  return (
    <div className={`card bg-gradient-to-br ${colors[color]} border`}>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">{title}</p>
          <p className="text-3xl font-bold text-white mt-1">{value}</p>
          {subtitle && <p className="text-xs text-slate-400 mt-1">{subtitle}</p>}
        </div>
        {icon && <div className="text-2xl opacity-80">{icon}</div>}
      </div>
    </div>
  )
}
