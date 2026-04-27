import { useEffect, useState } from 'react'
import axios from 'axios'
import DSABadge from '../components/DSABadge'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, LineChart, Line, Legend } from 'recharts'

export default function Analytics() {
  const [products, setProducts] = useState([])
  const [sortResult, setSortResult] = useState(null)
  const [sortMethod, setSortMethod] = useState('merge')
  const [field, setField] = useState('byValue')
  const [msg, setMsg] = useState('')

  const flash = m => { setMsg(m); setTimeout(() => setMsg(''), 3000) }

  useEffect(() => {
    axios.get('/api/inventory').then(r => setProducts(r.data.products)).catch(() => {})
  }, [])

  const runSort = async () => {
    const r = await axios.get(`/api/inventory/sort/${field}`)
    setSortResult({ sorted: r.data.sorted, method: r.data.method })
    flash(`✅ Sorted using server-side ${field} comparator`)
  }

  // Big-O comparison data
  const complexityData = [
    { n: 10,   bubble: 100,  merge: 33,  quick: 33,  heap: 33  },
    { n: 50,   bubble: 2500, merge: 282, quick: 282, heap: 282 },
    { n: 100,  bubble: 10000,merge: 664, quick: 664, heap: 664 },
    { n: 500,  bubble: 250000,merge:4482,quick: 4482,heap: 4482},
    { n: 1000, bubble: 1000000,merge:9965,quick:9965,heap:9965 },
  ]

  const categoryData = products.reduce((acc, p) => {
    const found = acc.find(a => a.category === p.category)
    if (found) found.count++; else acc.push({ category: p.category, count: 1 })
    return acc
  }, [])

  const COLORS = ['#6366f1','#06b6d4','#10b981','#f59e0b','#ef4444','#8b5cf6']

  return (
    <div className="space-y-6">
      <div>
        <h1 className="section-title text-2xl">Analytics & Sorting</h1>
        <div className="flex flex-wrap gap-2 mt-2">
          <DSABadge label="Merge Sort" type="sort" complexity="O(n log n)" />
          <DSABadge label="Quick Sort" type="sort" complexity="O(n log n) avg" />
          <DSABadge label="Heap Sort" type="heap" complexity="O(n log n)" />
        </div>
      </div>

      {msg && <div className="px-4 py-2 rounded-xl bg-brand-600/20 border border-brand-600/30 text-brand-300 text-sm">{msg}</div>}

      {/* Big-O Chart */}
      <div className="card">
        <p className="font-semibold text-white mb-1">Time Complexity Comparison</p>
        <p className="section-subtitle">Operations count vs n (Bubble O(n²) vs Merge/Quick/Heap O(n log n))</p>
        <ResponsiveContainer width="100%" height={220}>
          <LineChart data={complexityData}>
            <XAxis dataKey="n" tick={{ fill:'#94a3b8', fontSize:11 }} />
            <YAxis tick={{ fill:'#94a3b8', fontSize:10 }} width={55} tickFormatter={v=>v>=1000?`${(v/1000).toFixed(0)}k`:v} />
            <Tooltip contentStyle={{ background:'#16162a', border:'1px solid #252540', borderRadius:8 }} />
            <Legend wrapperStyle={{ fontSize:12, color:'#94a3b8' }} />
            <Line type="monotone" dataKey="bubble" stroke="#ef4444" strokeWidth={2} dot={false} name="Bubble O(n²)" />
            <Line type="monotone" dataKey="merge"  stroke="#6366f1" strokeWidth={2} dot={false} name="Merge O(n log n)" />
            <Line type="monotone" dataKey="quick"  stroke="#10b981" strokeWidth={2} dot={false} name="Quick O(n log n)" />
            <Line type="monotone" dataKey="heap"   stroke="#f59e0b" strokeWidth={2} dot={false} name="Heap O(n log n)" />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
        {/* Sort controls */}
        <div className="card">
          <p className="font-semibold text-white mb-4">Sort Inventory Report</p>
          <div className="grid grid-cols-2 gap-3 mb-4">
            <div>
              <label className="text-xs text-slate-400 mb-1 block">Algorithm</label>
              <select className="input" value={sortMethod} onChange={e=>setSortMethod(e.target.value)}>
                <option value="merge">Merge Sort — Stable</option>
                <option value="quick">Quick Sort — In-place</option>
                <option value="heap">Heap Sort — O(1) space</option>
              </select>
            </div>
            <div>
              <label className="text-xs text-slate-400 mb-1 block">Sort By</label>
              <select className="input" value={field} onChange={e=>setField(e.target.value)}>
                <option value="byValue">Value (High→Low)</option>
                <option value="byQuantity">Quantity (High→Low)</option>
                <option value="byWeight">Weight (Low→High)</option>
                <option value="byId">ID (Ascending)</option>
                <option value="byName">Name (A→Z)</option>
              </select>
            </div>
          </div>
          <button className="btn-primary w-full" onClick={runSort}>Sort ({products.length} items)</button>

          {sortResult && (
            <div className="mt-4 max-h-64 overflow-y-auto space-y-1">
              {sortResult.sorted?.map((p, i) => (
                <div key={p.id} className="flex items-center gap-3 p-2 rounded-lg bg-surface-700 text-sm">
                  <span className="text-slate-500 w-5 text-xs">{i+1}</span>
                  <span className="flex-1 text-slate-200 truncate">{p.name}</span>
                  <span className="text-green-400 font-semibold">${p.value}</span>
                  <span className="text-slate-500 text-xs">{p.quantity} units</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Category chart */}
        <div className="card">
          <p className="font-semibold text-white mb-1">Products by Category</p>
          <p className="section-subtitle">Aggregated from AVL inorder traversal</p>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={categoryData} layout="vertical">
              <XAxis type="number" tick={{ fill:'#94a3b8', fontSize:10 }} />
              <YAxis dataKey="category" type="category" tick={{ fill:'#94a3b8', fontSize:10 }} width={90} />
              <Tooltip contentStyle={{ background:'#16162a', border:'1px solid #252540', borderRadius:8 }} />
              <Bar dataKey="count" radius={[0,6,6,0]}>
                {categoryData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Algorithm comparison table */}
      <div className="card">
        <p className="font-semibold text-white mb-4">Algorithm Complexity Reference</p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead><tr className="border-b border-surface-600">
              {['Algorithm','Best','Average','Worst','Space','Stable','Use Case'].map(h=>(
                <th key={h} className="table-head pb-3 pr-4 text-left">{h}</th>
              ))}
            </tr></thead>
            <tbody>
              {[
                ['Merge Sort',    'O(n log n)','O(n log n)','O(n log n)','O(n)',   '✅','Stable sort, linked lists'],
                ['Quick Sort',    'O(n log n)','O(n log n)','O(n²)',      'O(log n)','❌','In-memory, cache friendly'],
                ['Heap Sort',     'O(n log n)','O(n log n)','O(n log n)','O(1)',   '❌','Priority queues, selection'],
                ['Bubble Sort',   'O(n)',      'O(n²)',     'O(n²)',      'O(1)',   '✅','Educational only'],
                ['Insertion Sort','O(n)',      'O(n²)',     'O(n²)',      'O(1)',   '✅','Small/nearly sorted arrays'],
              ].map(([name,...rest])=>(
                <tr key={name} className="border-b border-surface-700/40 hover:bg-surface-700/20">
                  <td className="py-3 pr-4 font-semibold text-brand-300">{name}</td>
                  {rest.map((v,i)=>(
                    <td key={i} className={`py-3 pr-4 font-mono text-xs ${v.includes('n²')?'text-red-400':v.includes('log')?'text-green-400':'text-slate-300'}`}>{v}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
