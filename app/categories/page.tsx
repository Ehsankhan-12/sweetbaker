"use client";
import { useState } from "react";
import { categories as initial, Category, PKR } from "@/lib/data";
import { Plus, Search, Pencil, Trash2, X } from "lucide-react";

export default function CategoriesPage() {
  const [items, setItems] = useState<Category[]>(initial);
  const [q, setQ] = useState("");
  const [editing, setEditing] = useState<Category | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: "", description: "", icon: "🍰", active: true });
  const [del, setDel] = useState<string | null>(null);

  const filtered = items.filter((c) => c.name.toLowerCase().includes(q.toLowerCase()));

  const openAdd = () => { setEditing(null); setForm({ name: "", description: "", icon: "🍰", active: true }); setShowForm(true); };
  const openEdit = (c: Category) => { setEditing(c); setForm({ name: c.name, description: c.description, icon: c.icon, active: c.active }); setShowForm(true); };
  const save = () => {
    if (editing) setItems(items.map((c) => c.id === editing.id ? { ...c, ...form } : c));
    else setItems([...items, { id: "c" + Date.now(), ...form, products: 0 }]);
    setShowForm(false);
  };
  const remove = (id: string) => { setItems(items.filter((c) => c.id !== id)); setDel(null); };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Categories</h1>
        <button onClick={openAdd} className="flex items-center gap-2 bg-[#D97706] text-white px-4 py-2 rounded-lg"><Plus size={16} /> Add Category</button>
      </div>
      <div className="mb-4 flex items-center gap-2 bg-white rounded-lg px-3 py-2 shadow-sm">
        <Search size={16} className="text-gray-400" />
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search categories..." className="flex-1 outline-none text-sm" />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((c) => (
          <div key={c.id} className="bg-white rounded-xl p-4 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-3xl">{c.icon}</span>
              <span className={`text-xs px-2 py-1 rounded-full ${c.active ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-500"}`}>{c.active ? "Active" : "Inactive"}</span>
            </div>
            <h3 className="font-semibold mt-2">{c.name}</h3>
            <p className="text-sm text-gray-500">{c.description}</p>
            <p className="text-xs text-gray-400 mt-1">{c.products} products</p>
            <div className="flex gap-2 mt-3">
              <button onClick={() => openEdit(c)} className="flex-1 text-sm bg-gray-100 hover:bg-gray-200 py-1.5 rounded-lg flex items-center justify-center gap-1"><Pencil size={14} /> Edit</button>
              <button onClick={() => setDel(c.id)} className="flex-1 text-sm bg-red-50 hover:bg-red-100 text-red-600 py-1.5 rounded-lg flex items-center justify-center gap-1"><Trash2 size={14} /> Delete</button>
            </div>
          </div>
        ))}
      </div>

      {showForm && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-md">
            <div className="flex justify-between mb-4"><h2 className="font-bold text-lg">{editing ? "Edit" : "Add"} Category</h2><button onClick={() => setShowForm(false)}><X size={20} /></button></div>
            <div className="space-y-3">
              <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Name" className="w-full border rounded-lg px-3 py-2" />
              <input value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="Description" className="w-full border rounded-lg px-3 py-2" />
              <input value={form.icon} onChange={(e) => setForm({ ...form, icon: e.target.value })} placeholder="Icon emoji" className="w-full border rounded-lg px-3 py-2" />
              <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={form.active} onChange={(e) => setForm({ ...form, active: e.target.checked })} /> Active</label>
            </div>
            <div className="flex gap-2 mt-4">
              <button onClick={save} className="flex-1 bg-[#D97706] text-white py-2 rounded-lg">Save</button>
              <button onClick={() => setShowForm(false)} className="flex-1 bg-gray-100 py-2 rounded-lg">Cancel</button>
            </div>
          </div>
        </div>
      )}
      {del && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-sm text-center">
            <p className="mb-4">Delete this category?</p>
            <div className="flex gap-2">
              <button onClick={() => remove(del)} className="flex-1 bg-red-600 text-white py-2 rounded-lg">Delete</button>
              <button onClick={() => setDel(null)} className="flex-1 bg-gray-100 py-2 rounded-lg">Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
