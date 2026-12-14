"use client";
import { useState } from "react";
import { customers as initial, Customer, PKR } from "@/lib/data";
import { Plus, Search, Pencil, Trash2, X, Wallet } from "lucide-react";

export default function CustomersPage() {
  const [items, setItems] = useState<Customer[]>(initial);
  const [q, setQ] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Customer | null>(null);
  const [del, setDel] = useState<string | null>(null);
  const [pay, setPay] = useState<string | null>(null);
  const [payAmt, setPayAmt] = useState(0);
  const [form, setForm] = useState({ name: "", phone: "", email: "", address: "", orders: 0, spent: 0, due: 0 });

  const filtered = items.filter((c) => c.name.toLowerCase().includes(q.toLowerCase()) || c.phone.includes(q));
  const openAdd = () => { setEditing(null); setForm({ name: "", phone: "", email: "", address: "", orders: 0, spent: 0, due: 0 }); setShowForm(true); };
  const openEdit = (c: Customer) => { setEditing(c); setForm({ ...c }); setShowForm(true); };
  const save = () => {
    if (editing) setItems(items.map((c) => c.id === editing.id ? { ...c, ...form } : c));
    else setItems([...items, { id: "cu" + Date.now(), ...form }]);
    setShowForm(false);
  };
  const remove = (id: string) => { setItems(items.filter((c) => c.id !== id)); setDel(null); };
  const receive = (id: string) => { setItems(items.map((c) => c.id === id ? { ...c, due: Math.max(0, c.due - payAmt) } : c)); setPay(null); setPayAmt(0); };

  return (
    <div>
      <div className="flex items-center justify-between mb-6"><h1 className="text-2xl font-bold">Customers</h1><button onClick={openAdd} className="flex items-center gap-2 bg-[#D97706] text-white px-4 py-2 rounded-lg"><Plus size={16} /> Add Customer</button></div>
      <div className="mb-4 flex items-center gap-2 bg-white rounded-lg px-3 py-2 shadow-sm"><Search size={16} className="text-gray-400" /><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search..." className="flex-1 outline-none text-sm" /></div>
      <div className="bg-white rounded-xl shadow-sm overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-[#FFFDF9]"><tr>{["Name","Phone","Email","Address","Orders","Spent","Due","Actions"].map(h=><th key={h} className="px-3 py-2 text-left font-semibold">{h}</th>)}</tr></thead>
          <tbody>{filtered.map((c)=>(
            <tr key={c.id} className="border-t">
              <td className="px-3 py-2 font-medium">{c.name}</td>
              <td className="px-3 py-2">{c.phone}</td>
              <td className="px-3 py-2">{c.email}</td>
              <td className="px-3 py-2">{c.address}</td>
              <td className="px-3 py-2">{c.orders}</td>
              <td className="px-3 py-2">{PKR(c.spent)}</td>
              <td className="px-3 py-2 text-red-600 font-semibold">{PKR(c.due)}</td>
              <td className="px-3 py-2"><div className="flex gap-1">
                <button onClick={()=>openEdit(c)} className="p-1.5 hover:bg-gray-100 rounded"><Pencil size={14}/></button>
                <button onClick={()=>setPay(c.id)} className="p-1.5 hover:bg-green-50 text-green-600 rounded" title="Receive Payment"><Wallet size={14}/></button>
                <button onClick={()=>setDel(c.id)} className="p-1.5 hover:bg-red-50 text-red-600 rounded"><Trash2 size={14}/></button>
              </div></td>
            </tr>
          ))}</tbody>
        </table>
      </div>
      {showForm && (<div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50"><div className="bg-white rounded-xl p-6 w-full max-w-md"><div className="flex justify-between mb-4"><h2 className="font-bold text-lg">{editing?"Edit":"Add"} Customer</h2><button onClick={()=>setShowForm(false)}><X size={20}/></button></div><div className="space-y-3">{["name","phone","email","address"].map(k=>(<input key={k} value={(form as any)[k]} onChange={(e)=>setForm({...form,[k]:e.target.value})} placeholder={k} className="w-full border rounded-lg px-3 py-2 text-sm"/>))}<div className="grid grid-cols-3 gap-2">{["orders","spent","due"].map(k=>(<input key={k} type="number" value={(form as any)[k]} onChange={(e)=>setForm({...form,[k]:Number(e.target.value)})} placeholder={k} className="border rounded-lg px-3 py-2 text-sm"/>))}</div></div><div className="flex gap-2 mt-4"><button onClick={save} className="flex-1 bg-[#D97706] text-white py-2 rounded-lg">Save</button><button onClick={()=>setShowForm(false)} className="flex-1 bg-gray-100 py-2 rounded-lg">Cancel</button></div></div></div>)}
      {del && (<div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50"><div className="bg-white rounded-xl p-6 w-full max-w-sm text-center"><p className="mb-4">Delete this customer?</p><div className="flex gap-2"><button onClick={()=>remove(del)} className="flex-1 bg-red-600 text-white py-2 rounded-lg">Delete</button><button onClick={()=>setDel(null)} className="flex-1 bg-gray-100 py-2 rounded-lg">Cancel</button></div></div></div>)}
      {pay && (<div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50"><div className="bg-white rounded-xl p-6 w-full max-w-sm"><h2 className="font-bold mb-3">Receive Payment</h2><input type="number" value={payAmt} onChange={(e)=>setPayAmt(Number(e.target.value))} className="w-full border rounded-lg px-3 py-2 mb-3"/><div className="flex gap-2"><button onClick={()=>receive(pay)} className="flex-1 bg-green-600 text-white py-2 rounded-lg">Receive</button><button onClick={()=>setPay(null)} className="flex-1 bg-gray-100 py-2 rounded-lg">Cancel</button></div></div></div>)}
    </div>
  );
}
