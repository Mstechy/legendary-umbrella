'use client'
import { useEffect, useState } from 'react'

export default function Admin(){
  const [orders, setOrders] = useState([])
  const [filter, setFilter] = useState('all')
  useEffect(()=> setOrders(JSON.parse(localStorage.getItem('bg_orders')||'[]')), [])
  function updateStatus(i, status){
    const list = [...orders]; list[i].status = status; setOrders(list)
    localStorage.setItem('bg_orders', JSON.stringify(list))
  }
  const shown = orders.filter(o=> filter==='all' ? true : o.status===filter)
  return (
    <div>
      <h2 className="font-bold text-xl">Admin — Orders</h2>
      <div className="mt-3 flex gap-2">
        <button onClick={()=>setFilter('all')} className="px-3 py-1 bg-slate-100 rounded">All</button>
        <button onClick={()=>setFilter('pending')} className="px-3 py-1 bg-slate-100 rounded">Pending</button>
        <button onClick={()=>setFilter('successful')} className="px-3 py-1 bg-slate-100 rounded">Successful</button>
      </div>
      <div className="mt-4 space-y-3">
        {shown.map((o,idx)=>(
            <div key={o.reference} className="bg-white p-3 rounded shadow">
              <div className="flex justify-between">
                <div>
                  <div className="font-bold">{o.reference}</div>
                  <div className="text-sm">Email: {o.email}</div>
                  <div className="text-sm">Total: ₦{o.total.toLocaleString()}</div>
                  <div className="text-sm">Status: {o.status}</div>
                </div>
                <div className="flex flex-col gap-2">
                  {o.status === 'pending' && <button onClick={()=>{ updateStatus(idx,'successful') }} className="px-3 py-1 bg-indigo-600 text-white rounded">Mark Successful</button>}
                  {o.status === 'pending' && <button onClick={()=>{ updateStatus(idx,'failed') }} className="px-3 py-1 bg-slate-200 rounded">Mark Failed</button>}
                </div>
              </div>
              <div className="mt-2 text-sm">Items: {o.items.map(it=> `${it.name} x${it.qty}`).join(', ')}</div>
            </div>
        ))}
      </div>
    </div>
  )
}
