"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Lock, Mail, Eye, EyeOff, User, Phone } from "lucide-react";

export default function AuthPage() {
  const router = useRouter();
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [show, setShow] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (mode === "login") {
      if (!email || !password) { setError("Please enter email and password"); return; }
      localStorage.setItem("sb_auth", "true");
      router.push("/");
    } else {
      if (!name || !email || !password) { setError("Please fill all fields"); return; }
      localStorage.setItem("sb_auth", "true");
      router.push("/");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#FFFDF9] p-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md p-8">
        <div className="text-center mb-6">
          <div className="w-16 h-16 mx-auto rounded-full bg-[#4A2C2A] flex items-center justify-center text-white text-3xl mb-3">🍰</div>
          <h1 className="text-2xl font-bold text-[#4A2C2A]">Sweet Bakers</h1>
          <p className="text-sm text-gray-500">Bakery Management & POS</p>
        </div>
        <div className="flex mb-6 bg-[#FFFDF9] rounded-lg p-1">
          <button onClick={() => setMode("login")} className={`flex-1 py-2 rounded-md text-sm font-medium ${mode === "login" ? "bg-[#D97706] text-white" : "text-[#4A2C2A]"}`}>Login</button>
          <button onClick={() => setMode("signup")} className={`flex-1 py-2 rounded-md text-sm font-medium ${mode === "signup" ? "bg-[#D97706] text-white" : "text-[#4A2C2A]"}`}>Sign Up</button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === "signup" && (
            <>
              <div>
                <label className="text-sm font-medium">Full Name</label>
                <div className="flex items-center border rounded-lg px-3 py-2 mt-1">
                  <User size={16} className="text-gray-400 mr-2" />
                  <input value={name} onChange={(e) => setName(e.target.value)} className="flex-1 outline-none text-sm" placeholder="Your name" />
                </div>
              </div>
              <div>
                <label className="text-sm font-medium">Phone</label>
                <div className="flex items-center border rounded-lg px-3 py-2 mt-1">
                  <Phone size={16} className="text-gray-400 mr-2" />
                  <input value={phone} onChange={(e) => setPhone(e.target.value)} className="flex-1 outline-none text-sm" placeholder="0300-1234567" />
                </div>
              </div>
            </>
          )}
          <div>
            <label className="text-sm font-medium">Email</label>
            <div className="flex items-center border rounded-lg px-3 py-2 mt-1">
              <Mail size={16} className="text-gray-400 mr-2" />
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="flex-1 outline-none text-sm" placeholder="admin@sweetbakers.com" />
            </div>
          </div>
          <div>
            <label className="text-sm font-medium">Password</label>
            <div className="flex items-center border rounded-lg px-3 py-2 mt-1">
              <Lock size={16} className="text-gray-400 mr-2" />
              <input type={show ? "text" : "password"} value={password} onChange={(e) => setPassword(e.target.value)} className="flex-1 outline-none text-sm" placeholder="••••••••" />
              <button type="button" onClick={() => setShow(!show)} className="text-gray-400">{show ? <EyeOff size={16} /> : <Eye size={16} />}</button>
            </div>
          </div>
          {error && <p className="text-red-600 text-sm">{error}</p>}
          <button type="submit" className="w-full bg-[#D97706] text-white py-3 rounded-lg font-semibold hover:bg-[#B45309]">
            {mode === "login" ? "Sign In" : "Create Account"}
          </button>
        </form>
        <p className="text-center text-xs text-gray-400 mt-6">© 2026 Sweet Bakers. All rights reserved.</p>
      </div>
    </div>
  );
}
