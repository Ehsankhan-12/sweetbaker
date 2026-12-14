export const PKR = (n: number) => `Rs. ${n.toLocaleString()}`;

export type Category = { id: string; name: string; description: string; icon: string; products: number; active: boolean };
export type Product = { id: string; sku: string; name: string; category: string; unit: string; cost: number; price: number; stock: number; low: number; expiry: string; status: string; image: string };
export type Customer = { id: string; name: string; phone: string; email: string; address: string; orders: number; spent: number; due: number };
export type Supplier = { id: string; name: string; company: string; phone: string; address: string; category: string; purchased: number; payable: number };
export type Sale = { id: string; invoice: string; customer: string; date: string; items: number; total: number; payment: string; status: string; orderStatus: string };
export type Purchase = { id: string; pid: string; date: string; supplier: string; items: number; total: number; paid: number; due: number; status: string };
export type Expense = { id: string; date: string; category: string; description: string; amount: number };

export const categories: Category[] = [
  { id: "c1", name: "Cakes", description: "Birthday & wedding cakes", icon: "🎂", products: 12, active: true },
  { id: "c2", name: "Traditional Mithai", description: "Gulab jamun, barfi", icon: "🍬", products: 18, active: true },
  { id: "c3", name: "Pastries", description: "Cream pastries", icon: "🍰", products: 9, active: true },
  { id: "c4", name: "Biscuits & Cookies", description: "Zeera, coconut", icon: "🍪", products: 14, active: true },
  { id: "c5", name: "Breads & Buns", description: "Fresh breads", icon: "🍞", products: 6, active: true },
  { id: "c6", name: "Savory Snacks", description: "Patties, samosa", icon: "🥟", products: 8, active: true },
  { id: "c7", name: "Raw Materials", description: "Flour, sugar, ghee", icon: "🌾", products: 20, active: true },
];

export const products: Product[] = [
  { id: "p1", sku: "CK-001", name: "Chocolate Fudge Cake (1kg)", category: "Cakes", unit: "per kg", cost: 1200, price: 2200, stock: 5, low: 3, expiry: "2026-12-20", status: "In Stock", image: "🎂" },
  { id: "p2", sku: "MT-001", name: "Mix Mithai (1kg)", category: "Traditional Mithai", unit: "per kg", cost: 900, price: 1600, stock: 8, low: 5, expiry: "2026-12-18", status: "In Stock", image: "🍬" },
  { id: "p3", sku: "MT-002", name: "Gulab Jamun (1kg)", category: "Traditional Mithai", unit: "per kg", cost: 700, price: 1300, stock: 2, low: 4, expiry: "2026-12-16", status: "Low Stock", image: "🍬" },
  { id: "p4", sku: "PS-001", name: "Chicken Patties", category: "Savory Snacks", unit: "per piece", cost: 40, price: 80, stock: 40, low: 10, expiry: "2026-12-15", status: "In Stock", image: "🥟" },
  { id: "p5", sku: "BC-001", name: "Zeera Biscuits (pack)", category: "Biscuits & Cookies", unit: "per box", cost: 120, price: 220, stock: 25, low: 8, expiry: "2027-03-01", status: "In Stock", image: "🍪" },
  { id: "p6", sku: "RM-001", name: "Desi Ghee (1kg)", category: "Raw Materials", unit: "per kg", cost: 1800, price: 2100, stock: 15, low: 5, expiry: "2027-06-01", status: "In Stock", image: "🧈" },
  { id: "p7", sku: "RM-002", name: "Wheat Flour (5kg)", category: "Raw Materials", unit: "per bag", cost: 450, price: 600, stock: 0, low: 5, expiry: "2027-08-01", status: "Out of Stock", image: "🌾" },
  { id: "p8", sku: "BR-001", name: "Milk Bread", category: "Breads & Buns", unit: "per piece", cost: 60, price: 120, stock: 20, low: 5, expiry: "2026-12-14", status: "In Stock", image: "🍞" },
];

export const customers: Customer[] = [
  { id: "cu1", name: "Ahmed Raza", phone: "0300-1234567", email: "ahmed@mail.com", address: "Lahore", orders: 5, spent: 12500, due: 2000 },
  { id: "cu2", name: "Fatima Khan", phone: "0321-9876543", email: "fatima@mail.com", address: "Karachi", orders: 3, spent: 8400, due: 0 },
  { id: "cu3", name: "Bilal Ahmed", phone: "0333-5556667", email: "", address: "Islamabad", orders: 2, spent: 5600, due: 1500 },
];

export const suppliers: Supplier[] = [
  { id: "s1", name: "Ali Traders", company: "Ali Wholesale", phone: "0300-1112223", address: "Lahore", category: "Raw Materials", purchased: 50000, payable: 8000 },
  { id: "s2", name: "Khan Dairy", company: "Khan Milk", phone: "0321-4445556", address: "Faisalabad", category: "Raw Materials", purchased: 20000, payable: 3000 },
];

export const sales: Sale[] = [
  { id: "sa1", invoice: "INV-001", customer: "Ahmed Raza", date: "2026-12-14", items: 3, total: 4500, payment: "Cash", status: "Paid", orderStatus: "Completed" },
  { id: "sa2", invoice: "INV-002", customer: "Walk-in", date: "2026-12-14", items: 2, total: 1600, payment: "JazzCash", status: "Paid", orderStatus: "Completed" },
  { id: "sa3", invoice: "INV-003", customer: "Fatima Khan", date: "2026-12-13", items: 1, total: 2200, payment: "Credit", status: "Unpaid", orderStatus: "Baking" },
];

export const purchases: Purchase[] = [
  { id: "pu1", pid: "PUR-001", date: "2026-12-12", supplier: "Ali Traders", items: 4, total: 15000, paid: 10000, due: 5000, status: "Partial" },
  { id: "pu2", pid: "PUR-002", date: "2026-12-10", supplier: "Khan Dairy", items: 2, total: 6000, paid: 6000, due: 0, status: "Paid" },
];

export const expenses: Expense[] = [
  { id: "e1", date: "2026-12-14", category: "Rent", description: "Shop rent Dec", amount: 30000 },
  { id: "e2", date: "2026-12-13", category: "Electricity", description: "Electric bill", amount: 8000 },
  { id: "e3", date: "2026-12-12", category: "Salaries", description: "Staff salary", amount: 25000 },
];
