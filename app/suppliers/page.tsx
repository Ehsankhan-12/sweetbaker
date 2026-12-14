"use client";
import { useState } from "react";
import { suppliers as initial, Supplier, PKR } from "@/lib/data";
import { Plus, Search, Pencil, Trash2, X, Wallet } from "lucide-react";

export default function SuppliersPage() {
  const [items, setItems] = useState<Supplier[]>(initial);
  const [q, setQ] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Supplier | null>(null);
  const [del, setDel] = useState<string | null>(null);
  const [pay, setPay] = useState<string | null>(null);
  const [payAmt, setPayAmt] = useState(0);
  const [form, setForm] = useState({ name: "", company: "", phone: "", address: "", category: "Raw Materials", purchased: 0, payable: 0 });

  const filtered = items.filter((s) => s.name.toLowerCase().includes(q.toLowerCase()) || s.company.toLowerCase().includes(q.toLowerCase()));
  const openAdd = () => { setEditing(null); setForm({ name: "", company: "", phone: "", address: "", category: "Raw Materials", purchased: 0, payable: 0 }); setShowForm(true); };
  const openEdit = (s: Supplier) => { setEditing(s); setForm({ ...s }); setShowForm(true); };
  const save = () => { if (editing) setItems(items.map((s) => s.id === editing.id ? { ...s, ...form } : s)); else setItems([...items, { id: "s" + Date.now(), ...form }]); setShowForm(false); };
  const remove = (id: string) => { setItems(items.filter((s) => s.id !== id)); setDel(null); };
  const paySupplier = (id: string) => { setItems(items.map((s) => s.id === id ? { ...s, payable: Math.max(0, s.payable - payAmt) } : s)); setPay(null); setPayAmt(0); };

  return (
    <div>
      <div className="flex items-center justify-between mb-6"><h1 className="text-2xl font-bold">Suppliers</h1><button onClick={openAdd} className="flex items-center gap-2 bg-[#D97706] text-white px-4 py-2 rounded-lg"><Plus size={16} /> Add Supplier</button></div>
      <div className="mb-4 flex items-center gap-2 bg-white rounded-lg px-3 py-2 shadow-sm"><Search size={16} className="text-gray-400" /><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search..." className="flex-1 outline-none text-sm" /></div>
      <div className="bg-white rounded-xl shadow-sm overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-[#FFFDF9]"><tr>{["Name","Company","Phone","Address","Category","Purchased","Payable","Actions"].map(h=><th key={h} className="px-3 py-2 text-left font-semibold">{h}</th>)}</tr></thead>
          <tbody>{filtered.map((s)=>(
            <tr key={s.id} className="border-t">
              <td className="px-3 py-2 font-medium">{s.name}</td>
              <td className="px-3 py-2">{s.company}</td>
              <td className="px-3 py-2">{s.phone}</td>
              <td className="px-3 py-2">{s.address}</td>
              <td className="px-3 py-2">{s.category}</td>
              <td className="px-3 py-2">{PKR(s.purchased)}</td>
              <td className="px-3 py-2 text-red-600 font-semibold">{PKR(s.payable)}</td>
              <td className="px-3 py-2"><div className="flex gap-1">
                <button onClick={()=>openEdit(s)} className="p-1.5 hover:bg-gray-100 rounded"><Pencil size={14}/></button>
                <button onClick={()=>setPay(s.id)} className="p-1.5 hover:bg-green-50 text-green-600 rounded"><Wallet size={14}/></button>
                <button onClick={()=>setDel(s.id)} className="p-1.5 hover:bg-red-50 text-red-600 rounded"><Trash2 size={14}/></button>
              </div></td>
            </tr>
          ))}</tbody>
        </table>
      </div>
      {showForm && (<div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50"><div className="bg-white rounded-xl p-6 w-full max-w-md"><div className="flex justify-between mb-4"><h2 className="font-bold text-lg">{editing?"Edit":"Add"} Supplier</h2><button onClick={()=>setShowForm(false)}><X size={20}/></button></div><div className="space-y-3">{["name","company","phone","address","category"].map(k=>(<input key={k} value={(form as any)[k]} onChange={(e)=>setForm({...form,[k]:e.target.value})} placeholder={k} className="w-full border rounded-lg px-3 py-2 text-sm"/>))}<div className="grid grid-cols-2 gap-2">{["purchased","payable"].map(k=>(<input key={k} type="number" value={(form as any)[k]} onChange={(e)=>setForm({...form,[k]:Number(e.target.value)})} placeholder={k} className="border rounded-lg px-3 py-2 text-sm"/>))}</div></div><div className="flex gap-2 mt-4"><button onClick={save} className="flex-1 bg-[#D97706] text-white py-2 rounded-lg">Save</button><button onClick={()=>setShowForm(false)} className="flex-1 bg-gray-100 py-2 rounded-lg">Cancel</button></div></div></div>)}
      {del && (<div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50"><div className="bg-white rounded-xl p-6 w-full max-w-sm text-center"><p className="mb-4">Delete this supplier?</p><div className="flex gap-2"><button onClick={()=>remove(del)} className="flex-1 bg-red-600 text-white py-2 rounded-lg">Delete</button><button onClick={()=>setDel(null)} className="flex-1 bg-gray-100 py-2 rounded-lg">Cancel</button></div></div></div>)}
      {pay && (<div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50"><div className="bg-white rounded-xl p-6 w-full max-w-sm"><h2 className="font-bold mb-3">Record Payment</h2><input type="number" value={payAmt} onChange={(e)=>setPayAmt(Number(e.target.value))} className="w-full border rounded-lg px-3 py-2 mb-3"/><div className="flex gap-2"><button onClick={()=>paySupplier(pay)} className="flex-1 bg-green-600 text-white py-2 rounded-lg">Pay</button><button onClick={()=>setPay(null)} className="flex-1 bg-gray-100 py-2 rounded-lg">Cancel</button></div></div></div>)}
    </div>
  );
}
