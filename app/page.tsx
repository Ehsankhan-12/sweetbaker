"use client";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from "recharts";
import { PKR } from "@/lib/data";
import { TrendingUp, DollarSign, ShoppingCart, Package, AlertTriangle, Clock } from "lucide-react";

const salesData = [
  { day: "Mon", sales: 12000, purchases: 5000 },
  { day: "Tue", sales: 18000, purchases: 7000 },
  { day: "Wed", sales: 15000, purchases: 4000 },
  { day: "Thu", sales: 22000, purchases: 9000 },
  { day: "Fri", sales: 28000, purchases: 11000 },
  { day: "Sat", sales: 32000, purchases: 6000 },
  { day: "Sun", sales: 25000, purchases: 8000 },
];
const catData = [
  { name: "Cakes", value: 35 },
  { name: "Mithai", value: 25 },
  { name: "Pastries", value: 15 },
  { name: "Biscuits", value: 12 },
  { name: "Snacks", value: 8 },
  { name: "Breads", value: 5 },
];
const COLORS = ["#D97706", "#4A2C2A", "#F59E0B", "#92400E", "#B45309", "#78350F"];

const kpis = [
  { label: "Today's Sales", value: PKR(28500), icon: DollarSign, color: "text-green-600" },
  { label: "Monthly Revenue", value: PKR(420000), icon: TrendingUp, color: "text-blue-600" },
  { label: "Total Purchases", value: PKR(125000), icon: ShoppingCart, color: "text-purple-600" },
  { label: "Net Profit", value: PKR(95000), icon: DollarSign, color: "text-emerald-600" },
  { label: "Low Stock Alerts", value: 3, icon: AlertTriangle, color: "text-yellow-600" },
  { label: "Pending Dues", value: PKR(3500), icon: Clock, color: "text-red-600" },
];

export default function Dashboard() {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Dashboard</h1>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-6">
        {kpis.map((k) => (
          <div key={k.label} className="bg-white rounded-xl p-4 shadow-sm">
            <k.icon size={20} className={k.color} />
            <p className="text-xs text-gray-500 mt-2">{k.label}</p>
            <p className="font-bold text-lg">{k.value}</p>
          </div>
        ))}
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-6">
        <div className="bg-white rounded-xl p-4 shadow-sm">
          <h3 className="font-semibold mb-3">Sales vs Purchases</h3>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={salesData}>
              <XAxis dataKey="day" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="sales" fill="#D97706" />
              <Bar dataKey="purchases" fill="#4A2C2A" />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-sm">
          <h3 className="font-semibold mb-3">Top Categories</h3>
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie data={catData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={90} label>
                {catData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
              </Pie>
              <Legend />
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="bg-white rounded-xl p-4 shadow-sm">
          <h3 className="font-semibold mb-3">Recent Sales</h3>
          <ul className="space-y-2 text-sm">
            {["INV-001 • Ahmed Raza • Rs. 4,500", "INV-002 • Walk-in • Rs. 1,600", "INV-003 • Fatima Khan • Rs. 2,200"].map((s) => <li key={s} className="border-b pb-1">{s}</li>)}
          </ul>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-sm">
          <h3 className="font-semibold mb-3">Low Stock</h3>
          <ul className="space-y-2 text-sm">
            {["Gulab Jamun (1kg) • 2 left", "Wheat Flour (5kg) • 0 left", "Milk Bread • expiring today"].map((s) => <li key={s} className="border-b pb-1 text-red-600">{s}</li>)}
          </ul>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-sm">
          <h3 className="font-semibold mb-3">Pending Supplier Payments</h3>
          <ul className="space-y-2 text-sm">
            {["Ali Traders • Rs. 8,000", "Khan Dairy • Rs. 3,000"].map((s) => <li key={s} className="border-b pb-1">{s}</li>)}
          </ul>
        </div>
      </div>
    </div>
  );
}
