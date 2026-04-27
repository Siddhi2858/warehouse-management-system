const palette = {
  avl:      'bg-violet-900/40 text-violet-300 border-violet-700/40',
  heap:     'bg-orange-900/40 text-orange-300 border-orange-700/40',
  graph:    'bg-cyan-900/40   text-cyan-300   border-cyan-700/40',
  dp:       'bg-green-900/40  text-green-300  border-green-700/40',
  greedy:   'bg-yellow-900/40 text-yellow-300 border-yellow-700/40',
  hash:     'bg-pink-900/40   text-pink-300   border-pink-700/40',
  sort:     'bg-blue-900/40   text-blue-300   border-blue-700/40',
  topo:     'bg-teal-900/40   text-teal-300   border-teal-700/40',
  bb:       'bg-red-900/40    text-red-300    border-red-700/40',
  default:  'bg-slate-800     text-slate-300  border-slate-600',
}

export default function DSABadge({ label, type = 'default', complexity }) {
  return (
    <span className={`badge border ${palette[type] || palette.default}`}>
      <span>⚡</span>
      <span>{label}</span>
      {complexity && <span className="opacity-70">· {complexity}</span>}
    </span>
  )
}
