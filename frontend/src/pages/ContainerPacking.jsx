import { useState } from 'react'
import axios from 'axios'

export default function ContainerPacking() {
  const [capacity, setCapacity] = useState(100)
  const [items, setItems]       = useState([{ name: 'Motor', weight: 40, value: 500 }])
  const [result, setResult]     = useState(null)
  const [msg, setMsg]           = useState('')

  const handlePack = async () => {
    try {
      const r = await axios.post('/api/knapsack', { items, capacity })
      setResult(r.data)
      setMsg('Optimized loading calculated by C++ DP Engine')
    } catch (e) { setMsg('Error optimizing packing') }
  }

  const addItem = () => setItems([...items, { name: '', weight: 0, value: 0 }])

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div>
        <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">Cargo Optimization</h2>
        <p className="text-slate-500 mt-1">C++ Dynamic Programming engine for maximum value container packing.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="dashboard-card lg:col-span-1">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
              <span className="w-2 h-5 bg-teal-600 rounded-full"></span>
              Loading Bay
            </h3>
            <button onClick={addItem} className="text-teal-600 font-bold text-xs hover:underline">+ Add Item</button>
          </div>
          
          <div className="space-y-6">
            <div>
              <label className="text-xs font-bold text-slate-500 uppercase mb-1.5 block">Container Capacity (kg)</label>
              <input type="number" className="input-field font-black text-teal-600" value={capacity} onChange={e=>setCapacity(+e.target.value)} />
            </div>
            
            <div className="h-px bg-slate-100"></div>
            
            <div className="space-y-4 max-h-[350px] overflow-y-auto pr-2">
              {items.map((it, i) => (
                <div key={i} className="p-4 bg-slate-50 rounded-xl space-y-3 border border-slate-100 shadow-sm transition-all hover:bg-white hover:border-teal-200">
                   <input className="bg-transparent border-b border-slate-200 w-full text-xs font-bold focus:border-teal-500 outline-none" placeholder="Item Name" value={it.name} onChange={e=>{
                     const n = [...items]; n[i].name = e.target.value; setItems(n)
                   }} />
                   <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="text-[10px] font-bold text-slate-400 block uppercase">Weight</label>
                        <input className="w-full bg-white rounded px-2 py-1 text-xs border border-slate-200" type="number" value={it.weight} onChange={e=>{
                          const n = [...items]; n[i].weight = +e.target.value; setItems(n)
                        }} />
                      </div>
                      <div>
                        <label className="text-[10px] font-bold text-slate-400 block uppercase">Value ($)</label>
                        <input className="w-full bg-white rounded px-2 py-1 text-xs border border-slate-200" type="number" value={it.value} onChange={e=>{
                          const n = [...items]; n[i].value = +e.target.value; setItems(n)
                        }} />
                      </div>
                   </div>
                </div>
              ))}
            </div>
            
            <button onClick={handlePack} className="btn-primary w-full h-12 bg-teal-600 hover:bg-teal-700 shadow-teal-100">Calculate Maximum Value</button>
          </div>
        </div>

        <div className="dashboard-card lg:col-span-2">
          <h3 className="text-lg font-bold text-slate-900 mb-6">Optimization Result</h3>
          {result ? (
            <div className="space-y-8">
              <div className="grid grid-cols-2 gap-4">
                 <div className="p-6 bg-teal-50 rounded-2xl border border-teal-100">
                    <p className="text-xs font-bold text-teal-600 uppercase mb-1">Max Combined Value</p>
                    <p className="text-3xl font-black text-slate-900">${result.maxValue}</p>
                 </div>
                 <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100">
                    <p className="text-xs font-bold text-slate-400 uppercase mb-1">Complexity</p>
                    <p className="text-3xl font-black text-slate-900">O(n*W)</p>
                 </div>
              </div>

              <div>
                <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-4">Selected Inventory for Loading</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {result.selectedItems.map((name, i) => (
                    <div key={i} className="flex items-center gap-3 p-4 bg-white border border-slate-200 rounded-xl shadow-sm transition-all hover:border-teal-500 hover:shadow-teal-100 group">
                       <div className="w-8 h-8 bg-teal-50 text-teal-600 rounded flex items-center justify-center font-black group-hover:bg-teal-600 group-hover:text-white transition-colors">
                          {i+1}
                       </div>
                       <p className="font-bold text-slate-800">{name}</p>
                    </div>
                  ))}
                  {result.selectedItems.length === 0 && <p className="text-slate-400 text-sm italic">No items could fit within the specified capacity.</p>}
                </div>
              </div>
            </div>
          ) : (
            <div className="h-full flex flex-col items-center justify-center border-2 border-dashed border-slate-100 rounded-2xl py-20">
               <span className="text-5xl mb-4 grayscale opacity-30">📦</span>
               <p className="text-slate-400 text-sm font-medium italic">Run optimization to view selected items.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
