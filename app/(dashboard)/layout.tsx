"use client";

import Link from "next/link";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { Rocket, LayoutDashboard, Database, Satellite, Sun, BrainCircuit, LogOut } from "lucide-react";
import { supabase } from "@/lib/supabase";

const navItems = [
  { name: "Mission Control", href: "/dashboard", icon: LayoutDashboard },
  { name: "Planetary Data", href: "/data/planets", icon: Database },
  { name: "NEO Tracking", href: "/data/asteroids", icon: Satellite },
  { name: "Space Weather", href: "/data/weather", icon: Sun },
  { name: "Cosmic Analyst", href: "/dashboard/ai", icon: BrainCircuit },
];

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  useEffect(() => {
    const checkSession = async () => {
      const { data: { session } } = await supabase.auth.getSession();

      if (!session) {
        window.location.href = "/auth/login";
      }
    }
    checkSession();
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    window.location.href = "/";
  };

  return (
    <div className="min-h-screen bg-nasa-black flex flex-col md:flex-row">
      {/* Sidebar */}
      <aside className="w-full md:w-64 bg-nasa-navy border-r border-nasa-border/50 flex flex-col">
        <div className="p-6 border-b border-nasa-border/50 flex items-center space-x-2">
          <Rocket className="h-6 w-6 text-nasa-amber" />
          <span className="font-mono font-bold text-nasa-offwhite uppercase tracking-tighter">
            Terminal OS
          </span>
        </div>

        <nav className="flex-1 p-4 space-y-2">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.name}
                href={item.href}
                className={`flex items-center space-x-3 px-4 py-3 font-mono text-sm transition-colors ${isActive
                  ? "bg-nasa-slate text-nasa-amber border-l-2 border-nasa-amber"
                  : "text-nasa-gray hover:bg-nasa-slate/50 hover:text-nasa-offwhite border-l-2 border-transparent"
                  }`}
              >
                <item.icon className="h-5 w-5" />
                <span className="uppercase">{item.name}</span>
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-nasa-border/50">
          <button
            onClick={handleLogout}
            className="flex items-center space-x-3 px-4 py-3 font-mono text-sm text-nasa-gray hover:text-nasa-orange w-full transition-colors"
          >
            <LogOut className="h-5 w-5" />
            <span className="uppercase">End Session</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto bg-[url('/grid.svg')] bg-center bg-fixed">
        <div className="p-4 md:p-8 max-w-7xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
}
