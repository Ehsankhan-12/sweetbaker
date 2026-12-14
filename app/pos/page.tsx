"use client";
import { useState } from "react";
import { products as initial, Product, PKR } from "@/lib/data";
import { Search, Plus, Minus, Trash2, Printer } from "lucide-react";

type CartItem = { product: Product; qty: number };

export default function POSPage() {
  const [products] = useState<Product[]>(initial);
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("All");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [customer, setCustomer] = useState("Walk-in");
  const [discount, setDiscount] = useState(0);
  const [payment, setPayment] = useState("Cash");
  const [cash, setCash] = useState(0);
  const [receipt, setReceipt] = useState(false);

  const cats = ["All", ...Array.from(new Set(products.map((p) => p.category)))];
  const filtered = products.filter((p) => p.name.toLowerCase().includes(q.toLowerCase()) && (cat === "All" || p.category === cat));

  const addToCart = (p: Product) => {
    const ex = cart.find((c) => c.product.id === p.id);
    if (ex) setCart(cart.map((c) => c.product.id === p.id ? { ...c, qty: c.qty + 1 } : c));
    else setCart([...cart, { product: p, qty: 1 }]);
  };
  const updateQty = (id: string, delta: number) => setCart(cart.map((c) => c.product.id === id ? { ...c, qty: Math.max(1, c.qty + delta) } : c));
  const remove = (id: string) => setCart(cart.filter((c) => c.product.id !== id));

  const subtotal = cart.reduce((a, c) => a + c.product.price * c.qty, 0);
  const total = Math.max(0, subtotal - discount);
  const change = payment === "Cash" ? Math.max(0, cash - total) : 0;

  const checkout = () => setReceipt(true);

  return (
    <div className="flex flex-col lg:flex-row gap-4 h-[calc(100vh-120px)]">
      <div className="flex-1 flex flex-col gap-3 overflow-hidden">
        <div className="flex gap-2">
          <div className="flex items-center gap-2 bg-white rounded-lg px-3 py-2 shadow-sm flex-1">
            <Search size={16} className="text-gray-400" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search products..." className="flex-1 outline-none text-sm" />
          </div>
          <select value={cat} onChange={(e) => setCat(e.target.value)} className="bg-white rounded-lg px-3 py-2 shadow-sm text-sm">
            {cats.map((c) => <option key={c}>{c}</option>)}
          </select>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-3 overflow-y-auto flex-1">
          {filtered.map((p) => (
            <button key={p.id} onClick={() => addToCart(p)} className="bg-white rounded-xl p-3 shadow-sm text-left hover:ring-2 hover:ring-[#D97706]">
              <div className="text-3xl mb-1">{p.image}</div>
              <p className="font-medium text-sm">{p.name}</p>
              <p className="text-xs text-gray-500">{p.category}</p>
              <p className="text-[#D97706] font-bold text-sm mt-1">{PKR(p.price)}</p>
              <p className="text-xs text-gray-400">Stock: {p.stock}</p>
            </button>
          ))}
        </div>
      </div>
      <div className="w-full lg:w-96 bg-white rounded-xl shadow-sm p-4 flex flex-col">
        <h2 className="font-bold text-lg mb-3">Cart</h2>
        <select value={customer} onChange={(e) => setCustomer(e.target.value)} className="border rounded-lg px-3 py-2 text-sm mb-3">
          <option>Walk-in</option><option>Ahmed Raza</option><option>Fatima Khan</option><option>Bilal Ahmed</option>
        </select>
        <div className="flex-1 overflow-y-auto space-y-2">
          {cart.length === 0 && <p className="text-gray-400 text-sm text-center mt-8">Cart empty</p>}
          {cart.map((c) => (
            <div key={c.product.id} className="flex items-center gap-2 border-b pb-2">
              <span className="text-xl">{c.product.image}</span>
              <div className="flex-1">
                <p className="text-sm font-medium">{c.product.name}</p>
                <p className="text-xs text-gray-500">{PKR(c.product.price)}</p>
              </div>
              <div className="flex items-center gap-1">
                <button onClick={() => updateQty(c.product.id, -1)} className="p-1 bg-gray-100 rounded"><Minus size={12} /></button>
                <span className="w-6 text-center text-sm">{c.qty}</span>
                <button onClick={() => updateQty(c.product.id, 1)} className="p-1 bg-gray-100 rounded"><Plus size={12} /></button>
              </div>
              <button onClick={() => remove(c.product.id)} className="text-red-500"><Trash2 size={14} /></button>
            </div>
          ))}
        </div>
        <div className="border-t pt-3 space-y-2 text-sm">
          <div className="flex justify-between"><span>Subtotal</span><span>{PKR(subtotal)}</span></div>
          <div className="flex items-center gap-2"><span>Discount</span><input type="number" value={discount} onChange={(e) => setDiscount(Number(e.target.value))} className="border rounded px-2 py-1 w-24 text-right" /></div>
          <div className="flex justify-between font-bold text-lg"><span>Total</span><span className="text-[#D97706]">{PKR(total)}</span></div>
          <select value={payment} onChange={(e) => setPayment(e.target.value)} className="w-full border rounded-lg px-3 py-2">
            <option>Cash</option><option>Card</option><option>JazzCash</option><option>EasyPaisa</option><option>Credit</option>
          </select>
          {payment === "Cash" && (
            <>
              <input type="number" value={cash} onChange={(e) => setCash(Number(e.target.value))} placeholder="Cash received" className="w-full border rounded-lg px-3 py-2" />
              <div className="flex justify-between"><span>Change</span><span>{PKR(change)}</span></div>
            </>
          )}
          <button onClick={checkout} disabled={cart.length === 0} className="w-full bg-[#D97706] text-white py-3 rounded-lg font-semibold disabled:opacity-50">Complete Sale</button>
        </div>
      </div>
      {receipt && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-sm">
            <div className="text-center mb-4">
              <h2 className="font-bold text-xl">Sweet Bakers</h2>
              <p className="text-xs text-gray-500">Thermal Receipt</p>
            </div>
            <div className="text-sm space-y-1 mb-3">
              <p>Customer: {customer}</p>
              <p>Date: {new Date().toLocaleString()}</p>
            </div>
            <div className="border-t border-b py-2 space-y-1 text-sm">
              {cart.map((c) => <div key={c.product.id} className="flex justify-between"><span>{c.product.name} x{c.qty}</span><span>{PKR(c.product.price * c.qty)}</span></div>)}
            </div>
            <div className="mt-2 text-sm space-y-1">
              <div className="flex justify-between"><span>Subtotal</span><span>{PKR(subtotal)}</span></div>
              <div className="flex justify-between"><span>Discount</span><span>{PKR(discount)}</span></div>
              <div className="flex justify-between font-bold"><span>Total</span><span>{PKR(total)}</span></div>
              <div className="flex justify-between"><span>Payment</span><span>{payment}</span></div>
              {payment === "Cash" && <div className="flex justify-between"><span>Change</span><span>{PKR(change)}</span></div>}
            </div>
            <div className="flex gap-2 mt-4">
              <button onClick={() => window.print()} className="flex-1 bg-[#4A2C2A] text-white py-2 rounded-lg flex items-center justify-center gap-2"><Printer size={14} /> Print</button>
              <button onClick={() => { setReceipt(false); setCart([]); setDiscount(0); setCash(0); }} className="flex-1 bg-gray-100 py-2 rounded-lg">New Sale</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
