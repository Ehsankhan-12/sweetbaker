"use client";
import { useState } from "react";
import { sales as initial, Sale, PKR } from "@/lib/data";
import { Plus, Search, Pencil, Trash2, X, Eye } from "lucide-react";

export default function SalesPage() {
  const [items, setItems] = useState<Sale[]>(initial);
  const [q, setQ] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Sale | null>(null);
  const [del, setDel] = useState<string | null>(null);
  const [view, setView] = useState<Sale | null>(null);
  const [form, setForm] = useState({ invoice: "", customer: "Walk-in", date: "2026-12-14", items: 0, total: 0, payment: "Cash", status: "Paid", orderStatus: "Completed" });

  const filtered = items.filter((s) => s.invoice.toLowerCase().includes(q.toLowerCase()) || s.customer.toLowerCase().includes(q.toLowerCase()));
  const openAdd = () => { setEditing(null); setForm({ invoice: "INV-" + (items.length+1).toString().padStart(3,"0"), customer: "Walk-in", date: "2026-12-14", items: 0, total: 0, payment: "Cash", status: "Paid", orderStatus: "Completed" }); setShowForm(true); };
  const openEdit = (s: Sale) => { setEditing(s); setForm({ ...s }); setShowForm(true); };
  const save = () => { if (editing) setItems(items.map((s) => s.id === editing.id ? { ...s, ...form } : s)); else setItems([...items, { id: "sa" + Date.now(), ...form }]); setShowForm(false); };
  const remove = (id: string) => { setItems(items.filter((s) => s.id !== id)); setDel(null); };

  return (
    <div>
      <div className="flex items-center justify-between mb-6"><h1 className="text-2xl font-bold">Sales & Orders</h1><button onClick={openAdd} className="flex items-center gap-2 bg-[#D97706] text-white px-4 py-2 rounded-lg"><Plus size={16} /> Add Sale</button></div>
      <div className="mb-4 flex items-center gap-2 bg-white rounded-lg px-3 py-2 shadow-sm"><Search size={16} className="text-gray-400" /><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search..." className="flex-1 outline-none text-sm" /></div>
      <div className="bg-white rounded-xl shadow-sm overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-[#FFFDF9]"><tr>{["Invoice","Customer","Date","Items","Total","Payment","Pay Status","Order Status","Actions"].map(h=><th key={h} className="px-3 py-2 text-left font-semibold">{h}</th>)}</tr></thead>
          <tbody>{filtered.map((s)=>(
            <tr key={s.id} className="border-t">
              <td className="px-3 py-2 font-medium">{s.invoice}</td>
              <td className="px-3 py-2">{s.customer}</td>
              <td className="px-3 py-2">{s.date}</td>
              <td className="px-3 py-2">{s.items}</td>
              <td className="px-3 py-2">{PKR(s.total)}</td>
              <td className="px-3 py-2">{s.payment}</td>
              <td className="px-3 py-2"><span className={`text-xs px-2 py-1 rounded-full ${s.status==="Paid"?"bg-green-100 text-green-700":s.status==="Partial"?"bg-yellow-100 text-yellow-700":"bg-red-100 text-red-700"}`}>{s.status}</span></td>
              <td className="px-3 py-2"><span className={`text-xs px-2 py-1 rounded-full ${s.orderStatus==="Completed"?"bg-green-100 text-green-700":s.orderStatus==="Cancelled"?"bg-red-100 text-red-700":"bg-blue-100 text-blue-700"}`}>{s.orderStatus}</span></td>
              <td className="px-3 py-2"><div className="flex gap-1">
                <button onClick={()=>setView(s)} className="p-1.5 hover:bg-gray-100 rounded"><Eye size={14}/></button>
                <button onClick={()=>openEdit(s)} className="p-1.5 hover:bg-gray-100 rounded"><Pencil size={14}/></button>
                <button onClick={()=>setDel(s.id)} className="p-1.5 hover:bg-red-50 text-red-600 rounded"><Trash2 size={14}/></button>
              </div></td>
            </tr>
          ))}</tbody>
        </table>
      </div>
      {showForm && (<div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50"><div className="bg-white rounded-xl p-6 w-full max-w-md"><div className="flex justify-between mb-4"><h2 className="font-bold text-lg">{editing?"Edit":"Add"} Sale</h2><button onClick={()=>setShowForm(false)}><X size={20}/></button></div><div className="space-y-3">
        {["invoice","customer"].map(k=>(<input key={k} value={(form as any)[k]} onChange={(e)=>setForm({...form,[k]:e.target.value})} placeholder={k} className="w-full border rounded-lg px-3 py-2 text-sm"/>))}
        <input type="date" value={form.date} onChange={(e)=>setForm({...form,date:e.target.value})} className="w-full border rounded-lg px-3 py-2 text-sm"/>
        <div className="grid grid-cols-2 gap-2">{["items","total"].map(k=>(<input key={k} type="number" value={(form as any)[k]} onChange={(e)=>setForm({...form,[k]:Number(e.target.value)})} placeholder={k} className="border rounded-lg px-3 py-2 text-sm"/>))}</div>
        <select value={form.payment} onChange={(e)=>setForm({...form,payment:e.target.value})} className="w-full border rounded-lg px-3 py-2 text-sm"><option>Cash</option><option>Card</option><option>JazzCash</option><option>EasyPaisa</option><option>Credit</option></select>
        <select value={form.status} onChange={(e)=>setForm({...form,status:e.target.value})} className="w-full border rounded-lg px-3 py-2 text-sm"><option>Paid</option><option>Partial</option><option>Unpaid</option></select>
        <select value={form.orderStatus} onChange={(e)=>setForm({...form,orderStatus:e.target.value})} className="w-full border rounded-lg px-3 py-2 text-sm"><option>Completed</option><option>Baking</option><option>Cancelled</option></select>
      </div><div className="flex gap-2 mt-4"><button onClick={save} className="flex-1 bg-[#D97706] text-white py-2 rounded-lg">Save</button><button onClick={()=>setShowForm(false)} className="flex-1 bg-gray-100 py-2 rounded-lg">Cancel</button></div></div></div>)}
      {del && (<div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50"><div className="bg-white rounded-xl p-6 w-full max-w-sm text-center"><p className="mb-4">Delete this sale?</p><div className="flex gap-2"><button onClick={()=>remove(del)} className="flex-1 bg-red-600 text-white py-2 rounded-lg">Delete</button><button onClick={()=>setDel(null)} className="flex-1 bg-gray-100 py-2 rounded-lg">Cancel</button></div></div></div>)}
      {view && (<div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50"><div className="bg-white rounded-xl p-6 w-full max-w-sm"><h2 className="font-bold mb-2">{view.invoice}</h2><p>{view.customer} • {view.date}</p><p>{view.items} items • {PKR(view.total)}</p><p>{view.payment} • {view.status}</p><button onClick={()=>setView(null)} className="mt-4 w-full bg-gray-100 py-2 rounded-lg">Close</button></div></div>)}
    </div>
  );
}

