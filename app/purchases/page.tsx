"use client";
import { useState } from "react";
import { purchases as initial, Purchase, PKR } from "@/lib/data";
import { Plus, Search, Pencil, Trash2, X, Eye } from "lucide-react";

export default function PurchasesPage() {
  const [items, setItems] = useState<Purchase[]>(initial);
  const [q, setQ] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Purchase | null>(null);
  const [del, setDel] = useState<string | null>(null);
  const [form, setForm] = useState({ pid: "", date: "2026-12-14", supplier: "", items: 0, total: 0, paid: 0, due: 0, status: "Pending" });

  const filtered = items.filter((p) => p.pid.toLowerCase().includes(q.toLowerCase()) || p.supplier.toLowerCase().includes(q.toLowerCase()));
  const openAdd = () => { setEditing(null); setForm({ pid: "PUR-" + (items.length+1).toString().padStart(3,"0"), date: "2026-12-14", supplier: "", items: 0, total: 0, paid: 0, due: 0, status: "Pending" }); setShowForm(true); };
  const openEdit = (p: Purchase) => { setEditing(p); setForm({ ...p }); setShowForm(true); };
  const save = () => { const due = form.total - form.paid; const status = due <= 0 ? "Paid" : form.paid > 0 ? "Partial" : "Pending"; const f = { ...form, due, status }; if (editing) setItems(items.map((p) => p.id === editing.id ? { ...p, ...f } : p)); else setItems([...items, { id: "pu" + Date.now(), ...f }]); setShowForm(false); };
  const remove = (id: string) => { setItems(items.filter((p) => p.id !== id)); setDel(null); };

  return (
    <div>
      <div className="flex items-center justify-between mb-6"><h1 className="text-2xl font-bold">Purchases</h1><button onClick={openAdd} className="flex items-center gap-2 bg-[#D97706] text-white px-4 py-2 rounded-lg"><Plus size={16} /> New Purchase</button></div>
      <div className="mb-4 flex items-center gap-2 bg-white rounded-lg px-3 py-2 shadow-sm"><Search size={16} className="text-gray-400" /><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search..." className="flex-1 outline-none text-sm" /></div>
      <div className="bg-white rounded-xl shadow-sm overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-[#FFFDF9]"><tr>{["Purchase ID","Date","Supplier","Items","Total","Paid","Due","Status","Actions"].map(h=><th key={h} className="px-3 py-2 text-left font-semibold">{h}</th>)}</tr></thead>
          <tbody>{filtered.map((p)=>(
            <tr key={p.id} className="border-t">
              <td className="px-3 py-2 font-medium">{p.pid}</td>
              <td className="px-3 py-2">{p.date}</td>
              <td className="px-3 py-2">{p.supplier}</td>
              <td className="px-3 py-2">{p.items}</td>
              <td className="px-3 py-2">{PKR(p.total)}</td>
              <td className="px-3 py-2">{PKR(p.paid)}</td>
              <td className="px-3 py-2 text-red-600">{PKR(p.due)}</td>
              <td className="px-3 py-2"><span className={`text-xs px-2 py-1 rounded-full ${p.status==="Paid"?"bg-green-100 text-green-700":p.status==="Partial"?"bg-yellow-100 text-yellow-700":"bg-red-100 text-red-700"}`}>{p.status}</span></td>
              <td className="px-3 py-2"><div className="flex gap-1">
                <button onClick={()=>openEdit(p)} className="p-1.5 hover:bg-gray-100 rounded"><Pencil size={14}/></button>
                <button onClick={()=>setDel(p.id)} className="p-1.5 hover:bg-red-50 text-red-600 rounded"><Trash2 size={14}/></button>
              </div></td>
            </tr>
          ))}</tbody>
        </table>
      </div>
      {showForm && (<div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50"><div className="bg-white rounded-xl p-6 w-full max-w-md"><div className="flex justify-between mb-4"><h2 className="font-bold text-lg">{editing?"Edit":"New"} Purchase</h2><button onClick={()=>setShowForm(false)}><X size={20}/></button></div><div className="space-y-3">
        {["pid","supplier"].map(k=>(<input key={k} value={(form as any)[k]} onChange={(e)=>setForm({...form,[k]:e.target.value})} placeholder={k} className="w-full border rounded-lg px-3 py-2 text-sm"/>))}
        <input type="date" value={form.date} onChange={(e)=>setForm({...form,date:e.target.value})} className="w-full border rounded-lg px-3 py-2 text-sm"/>
        <div className="grid grid-cols-3 gap-2">{["items","total","paid"].map(k=>(<input key={k} type="number" value={(form as any)[k]} onChange={(e)=>setForm({...form,[k]:Number(e.target.value)})} placeholder={k} className="border rounded-lg px-3 py-2 text-sm"/>))}</div>
      </div><div className="flex gap-2 mt-4"><button onClick={save} className="flex-1 bg-[#D97706] text-white py-2 rounded-lg">Save</button><button onClick={()=>setShowForm(false)} className="flex-1 bg-gray-100 py-2 rounded-lg">Cancel</button></div></div></div>)}
      {del && (<div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50"><div className="bg-white rounded-xl p-6 w-full max-w-sm text-center"><p className="mb-4">Delete this purchase?</p><div className="flex gap-2"><button onClick={()=>remove(del)} className="flex-1 bg-red-600 text-white py-2 rounded-lg">Delete</button><button onClick={()=>setDel(null)} className="flex-1 bg-gray-100 py-2 rounded-lg">Cancel</button></div></div></div>)}
    </div>
  );
}

