"use client";
import { useState } from "react";
import { products as initial, Product, PKR } from "@/lib/data";
import { Plus, Search, Pencil, Trash2, X, Filter } from "lucide-react";

export default function ProductsPage() {
  const [items, setItems] = useState<Product[]>(initial);
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("All");
  const [stock, setStock] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Product | null>(null);
  const [del, setDel] = useState<string | null>(null);
  const [form, setForm] = useState({ sku: "", name: "", category: "Cakes", unit: "per piece", cost: 0, price: 0, stock: 0, low: 5, expiry: "", status: "In Stock", image: "🍰" });

  const cats = ["All", ...Array.from(new Set(items.map((i) => i.category)))];
  const filtered = items.filter((p) =>
    p.name.toLowerCase().includes(q.toLowerCase()) &&
    (cat === "All" || p.category === cat) &&
    (stock === "All" || p.status === stock)
  );

  const openAdd = () => { setEditing(null); setForm({ sku: "", name: "", category: "Cakes", unit: "per piece", cost: 0, price: 0, stock: 0, low: 5, expiry: "", status: "In Stock", image: "🍰" }); setShowForm(true); };
  const openEdit = (p: Product) => { setEditing(p); setForm({ ...p }); setShowForm(true); };
  const save = () => {
    if (editing) setItems(items.map((p) => p.id === editing.id ? { ...p, ...form } : p));
    else setItems([...items, { id: "p" + Date.now(), ...form }]);
    setShowForm(false);
  };
  const remove = (id: string) => { setItems(items.filter((p) => p.id !== id)); setDel(null); };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Products & Inventory</h1>
        <button onClick={openAdd} className="flex items-center gap-2 bg-[#D97706] text-white px-4 py-2 rounded-lg"><Plus size={16} /> Add Product</button>
      </div>
      <div className="flex flex-wrap gap-3 mb-4">
        <div className="flex items-center gap-2 bg-white rounded-lg px-3 py-2 shadow-sm flex-1 min-w-[200px]">
          <Search size={16} className="text-gray-400" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search products..." className="flex-1 outline-none text-sm" />
        </div>
        <select value={cat} onChange={(e) => setCat(e.target.value)} className="bg-white rounded-lg px-3 py-2 shadow-sm text-sm"><option>All Categories</option>{cats.filter((c) => c !== "All").map((c) => <option key={c}>{c}</option>)}</select>
        <select value={stock} onChange={(e) => setStock(e.target.value)} className="bg-white rounded-lg px-3 py-2 shadow-sm text-sm">
          <option value="All">All Stock</option><option>In Stock</option><option>Low Stock</option><option>Out of Stock</option>
        </select>
      </div>
      <div className="bg-white rounded-xl shadow-sm overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-[#FFFDF9] text-left">
            <tr>{["Image","SKU","Name","Category","Unit","Cost","Price","Stock","Low","Expiry","Status","Actions"].map((h) => <th key={h} className="px-3 py-2 font-semibold">{h}</th>)}</tr>
          </thead>
          <tbody>
            {filtered.map((p) => (
              <tr key={p.id} className="border-t">
                <td className="px-3 py-2 text-xl">{p.image}</td>
                <td className="px-3 py-2">{p.sku}</td>
                <td className="px-3 py-2 font-medium">{p.name}</td>
                <td className="px-3 py-2">{p.category}</td>
                <td className="px-3 py-2">{p.unit}</td>
                <td className="px-3 py-2">{PKR(p.cost)}</td>
                <td className="px-3 py-2">{PKR(p.price)}</td>
                <td className="px-3 py-2">{p.stock}</td>
                <td className="px-3 py-2">{p.low}</td>
                <td className="px-3 py-2">{p.expiry}</td>
                <td className="px-3 py-2"><span className={`text-xs px-2 py-1 rounded-full ${p.status === "In Stock" ? "bg-green-100 text-green-700" : p.status === "Low Stock" ? "bg-yellow-100 text-yellow-700" : "bg-red-100 text-red-700"}`}>{p.status}</span></td>
                <td className="px-3 py-2">
                  <div className="flex gap-1">
                    <button onClick={() => openEdit(p)} className="p-1.5 hover:bg-gray-100 rounded"><Pencil size={14} /></button>
                    <button onClick={() => setDel(p.id)} className="p-1.5 hover:bg-red-50 text-red-600 rounded"><Trash2 size={14} /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showForm && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 overflow-auto">
          <div className="bg-white rounded-xl p-6 w-full max-w-2xl my-8">
            <div className="flex justify-between mb-4"><h2 className="font-bold text-lg">{editing ? "Edit" : "Add"} Product</h2><button onClick={() => setShowForm(false)}><X size={20} /></button></div>
            <div className="grid grid-cols-2 gap-3">
              {[
                ["sku","SKU"],["name","Name"],["category","Category"],["unit","Unit"],["cost","Cost"],["price","Price"],["stock","Stock"],["low","Low Alert"],["expiry","Expiry"],["status","Status"],["image","Image emoji"],
              ].map(([k,label]) => (
                <div key={k}>
                  <label className="text-xs text-gray-500">{label}</label>
                  <input value={(form as any)[k]} onChange={(e) => setForm({ ...form, [k]: ["cost","price","stock","low"].includes(k) ? Number(e.target.value) : e.target.value })} className="w-full border rounded-lg px-3 py-2 text-sm" />
                </div>
              ))}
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
            <p className="mb-4">Delete this product?</p>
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
