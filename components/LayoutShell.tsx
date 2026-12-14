"use client";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import Sidebar from "@/components/Sidebar";

export default function LayoutShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const isLogin = pathname === "/login";
  useEffect(() => {
    if (!isLogin && typeof window !== "undefined" && !localStorage.getItem("sb_auth")) {
      router.replace("/login");
    }
  }, [isLogin, router]);
  if (isLogin) return <main className="min-h-screen">{children}</main>;
  return (
    <>
      <Sidebar />
      <main className="flex-1 min-h-screen overflow-x-hidden p-4 md:p-6">{children}</main>
    </>
  );
}
