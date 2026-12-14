"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import {
  LayoutDashboard, ShoppingCart, Receipt, FolderTree, Package, Truck, Users, UserCircle, Wallet, Menu, X, ChevronLeft, LogOut
} from "lucide-react";

const links = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/pos", label: "POS / New Sale", icon: ShoppingCart },
  { href: "/sales", label: "Sales & Orders", icon: Receipt },
  { href: "/categories", label: "Categories", icon: FolderTree },
  { href: "/products", label: "Products & Inventory", icon: Package },
  { href: "/purchases", label: "Purchases", icon: Truck },
  { href: "/suppliers", label: "Suppliers", icon: Users },
  { href: "/customers", label: "Customers", icon: UserCircle },
  { href: "/expenses", label: "Expenses & Reports", icon: Wallet },
];

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const [collapsed, setCollapsed] = useState(false);
  const [showLogout, setShowLogout] = useState(false);
  const [open, setOpen] = useState(false);
  return (
    <>
      <button onClick={() => setOpen(true)} className="md:hidden fixed top-4 left-4 z-50 bg-[#4A2C2A] text-white p-2 rounded-lg">
        <Menu size={20} />
      </button>
      <aside className={`${open ? "translate-x-0" : "-translate-x-full"} md:translate-x-0 fixed md:static z-40 top-0 left-0 h-full bg-[#4A2C2A] text-white transition-all duration-300 ${collapsed ? "w-16" : "w-64"} flex flex-col`}>
        <div className="flex items-center justify-between p-4 border-b border-white/10">
          {!collapsed && <span className="font-bold text-lg">Sweet Bakers</span>}
          <button onClick={() => (window.innerWidth < 768 ? setOpen(false) : setCollapsed(!collapsed))} className="text-white/70 hover:text-white">
            {open ? <X size={20} /> : <ChevronLeft size={20} className={collapsed ? "rotate-180" : ""} />}
          </button>
        </div>
        <nav className="flex-1 overflow-y-auto p-2 space-y-1">
          {links.map((l) => {
            const active = pathname === l.href;
            return (
              <Link key={l.href} href={l.href} onClick={() => setOpen(false)}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors ${active ? "bg-[#D97706] text-white" : "text-white/80 hover:bg-white/10"}`}>
                <l.icon size={18} />
                {!collapsed && <span>{l.label}</span>}
              </Link>
            );
          })}
        </nav>
        <div className="p-2 border-t border-white/10">
          <button onClick={() => setShowLogout(true)} className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-white/80 hover:bg-white/10 w-full">
            <LogOut size={18} />
            {!collapsed && <span>Logout</span>}
          </button>
        </div>
      </aside>
      {showLogout && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-sm text-center text-[#4A2C2A]">
            <h2 className="font-bold text-lg mb-2">Logout</h2>
            <p className="text-sm text-gray-500 mb-4">Are you sure you want to logout?</p>
            <div className="flex gap-2">
              <button onClick={() => { localStorage.removeItem("sb_auth"); router.replace("/login"); }} className="flex-1 bg-red-600 text-white py-2 rounded-lg">Yes</button>
              <button onClick={() => setShowLogout(false)} className="flex-1 bg-gray-100 py-2 rounded-lg">No</button>
            </div>
          </div>
        </div>
      )}
      {open && <div onClick={() => setOpen(false)} className="md:hidden fixed inset-0 bg-black/40 z-30" />}
    </>
  );
}
