"use client";
import { useState } from "react";
import { expenses as initial, Expense, PKR } from "@/lib/data";
import { Plus, Search, Pencil, Trash2, X } from "lucide-react";

export default function ExpensesPage() {
  const [items, setItems] = useState<Expense[]>(initial);
  const [q, setQ] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Expense | null>(null);
  const [del, setDel] = useState<string | null>(null);
  const [form, setForm] = useState({ date: "2026-12-14", category: "Rent", description: "", amount: 0 });

  const filtered = items.filter((e) => e.description.toLowerCase().includes(q.toLowerCase()) || e.category.toLowerCase().includes(q.toLowerCase()));
  const openAdd = () => { setEditing(null); setForm({ date: "2026-12-14", category: "Rent", description: "", amount: 0 }); setShowForm(true); };
  const openEdit = (e: Expense) => { setEditing(e); setForm({ ...e }); setShowForm(true); };
  const save = () => { if (editing) setItems(items.map((e) => e.id === editing.id ? { ...e, ...form } : e)); else setItems([...items, { id: "e" + Date.now(), ...form }]); setShowForm(false); };
  const remove = (id: string) => { setItems(items.filter((e) => e.id !== id)); setDel(null); };

  const total = items.reduce((a, b) => a + b.amount, 0);

  return (
    <div>
      <div className="flex items-center justify-between mb-6"><h1 className="text-2xl font-bold">Expenses & Reports</h1><button onClick={openAdd} className="flex items-center gap-2 bg-[#D97706] text-white px-4 py-2 rounded-lg"><Plus size={16} /> Add Expense</button></div>
      <div className="bg-white rounded-xl p-4 shadow-sm mb-4 flex justify-between items-center"><span className="font-semibold">Total Expenses</span><span className="text-red-600 font-bold">{PKR(total)}</span></div>
      <div className="mb-4 flex items-center gap-2 bg-white rounded-lg px-3 py-2 shadow-sm"><Search size={16} className="text-gray-400" /><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search..." className="flex-1 outline-none text-sm" /></div>
      <div className="bg-white rounded-xl shadow-sm overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-[#FFFDF9]"><tr>{["Date","Category","Description","Amount","Actions"].map(h=><th key={h} className="px-3 py-2 text-left font-semibold">{h}</th>)}</tr></thead>
          <tbody>{filtered.map((e)=>(
            <tr key={e.id} className="border-t">
              <td className="px-3 py-2">{e.date}</td>
              <td className="px-3 py-2">{e.category}</td>
              <td className="px-3 py-2">{e.description}</td>
              <td className="px-3 py-2">{PKR(e.amount)}</td>
              <td className="px-3 py-2"><div className="flex gap-1">
                <button onClick={()=>openEdit(e)} className="p-1.5 hover:bg-gray-100 rounded"><Pencil size={14}/></button>
                <button onClick={()=>setDel(e.id)} className="p-1.5 hover:bg-red-50 text-red-600 rounded"><Trash2 size={14}/></button>
              </div></td>
            </tr>
          ))}</tbody>
        </table>
      </div>
      {showForm && (<div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50"><div className="bg-white rounded-xl p-6 w-full max-w-md"><div className="flex justify-between mb-4"><h2 className="font-bold text-lg">{editing?"Edit":"Add"} Expense</h2><button onClick={()=>setShowForm(false)}><X size={20}/></button></div><div className="space-y-3">
        <input type="date" value={form.date} onChange={(e)=>setForm({...form,date:e.target.value})} className="w-full border rounded-lg px-3 py-2 text-sm"/>
        <input value={form.category} onChange={(e)=>setForm({...form,category:e.target.value})} placeholder="Category" className="w-full border rounded-lg px-3 py-2 text-sm"/>
        <input value={form.description} onChange={(e)=>setForm({...form,description:e.target.value})} placeholder="Description" className="w-full border rounded-lg px-3 py-2 text-sm"/>
        <input type="number" value={form.amount} onChange={(e)=>setForm({...form,amount:Number(e.target.value)})} placeholder="Amount" className="w-full border rounded-lg px-3 py-2 text-sm"/>
      </div><div className="flex gap-2 mt-4"><button onClick={save} className="flex-1 bg-[#D97706] text-white py-2 rounded-lg">Save</button><button onClick={()=>setShowForm(false)} className="flex-1 bg-gray-100 py-2 rounded-lg">Cancel</button></div></div></div>)}
      {del && (<div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50"><div className="bg-white rounded-xl p-6 w-full max-w-sm text-center"><p className="mb-4">Delete this expense?</p><div className="flex gap-2"><button onClick={()=>remove(del)} className="flex-1 bg-red-600 text-white py-2 rounded-lg">Delete</button><button onClick={()=>setDel(null)} className="flex-1 bg-gray-100 py-2 rounded-lg">Cancel</button></div></div></div>)}
    </div>
  );
}

